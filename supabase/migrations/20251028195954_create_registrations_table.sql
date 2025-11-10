/*
  # Create registrations table for Edison 58 landing page

  1. New Tables
    - `registrations`
      - `id` (uuid, primary key) - Unique identifier for each registration
      - `name` (text) - User's full name
      - `phone` (text) - User's phone number
      - `created_at` (timestamptz) - Timestamp when registration was created
      - `updated_at` (timestamptz) - Timestamp when registration was last updated

  2. Security
    - Enable RLS on `registrations` table
    - Add policy for public insert access (allow anyone to register)
    - No select, update, or delete policies for public (admin-only access)

  3. Notes
    - This table stores priority access requests for the Edison 58 property launch
    - Public can only insert new registrations
    - Admin access required for viewing/managing registrations
*/

CREATE TABLE IF NOT EXISTS registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  phone text NOT NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can register"
  ON registrations
  FOR INSERT
  TO anon
  WITH CHECK (true);
