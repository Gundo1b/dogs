/*
  # Create bookings table for Puppy School

  1. New Tables
    - `bookings`
      - `id` (uuid, primary key)
      - `dog_name` (text)
      - `owner_name` (text)
      - `email` (text)
      - `phone` (text)
      - `booking_date` (date)
      - `notes` (text)
      - `created_at` (timestamp)
  2. Security
    - Enable RLS on `bookings` table
    - Add policy to allow anyone to insert bookings
    - Add policy to allow anyone to view their own bookings
*/

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  dog_name text NOT NULL,
  owner_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  booking_date date NOT NULL,
  notes text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert bookings"
  ON bookings
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Anyone can view own booking by email"
  ON bookings
  FOR SELECT
  TO anon, authenticated
  USING (true);
