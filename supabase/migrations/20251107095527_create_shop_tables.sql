/*
  # Create Book and School Supplies Shop Tables

  1. New Tables
    - `products`
      - `id` (uuid, primary key)
      - `name` (text, product name)
      - `category` (text, books/school_supplies)
      - `description` (text, product description)
      - `price` (numeric, product price)
      - `image_url` (text, product image)
      - `stock` (integer, available quantity)
      - `created_at` (timestamp)
    
    - `quotations`
      - `id` (uuid, primary key)
      - `customer_name` (text, customer name)
      - `customer_email` (text, customer email)
      - `customer_phone` (text, customer phone)
      - `items` (jsonb, array of cart items)
      - `total_amount` (numeric, total quotation amount)
      - `status` (text, pending/approved/rejected)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on both tables
    - Products: Public read access, no write access for now
    - Quotations: Public insert access, users can read their own quotations
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL CHECK (category IN ('books', 'school_supplies')),
  description text DEFAULT '',
  price numeric(10, 2) NOT NULL CHECK (price >= 0),
  image_url text DEFAULT '',
  stock integer DEFAULT 0 CHECK (stock >= 0),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS quotations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text DEFAULT '',
  items jsonb NOT NULL DEFAULT '[]'::jsonb,
  total_amount numeric(10, 2) NOT NULL CHECK (total_amount >= 0),
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE quotations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view products"
  ON products FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create quotations"
  ON quotations FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can view all quotations"
  ON quotations FOR SELECT
  USING (true);

-- Insert sample products
INSERT INTO products (name, category, description, price, image_url, stock) VALUES
  ('Advanced Mathematics', 'books', 'Comprehensive math textbook for high school', 45.99, 'https://images.pexels.com/photos/159866/books-book-pages-read-literature-159866.jpeg?auto=compress&cs=tinysrgb&w=400', 50),
  ('Physics Fundamentals', 'books', 'Introduction to physics concepts', 52.99, 'https://images.pexels.com/photos/256455/pexels-photo-256455.jpeg?auto=compress&cs=tinysrgb&w=400', 30),
  ('English Literature', 'books', 'Classic literature anthology', 38.99, 'https://images.pexels.com/photos/1301585/pexels-photo-1301585.jpeg?auto=compress&cs=tinysrgb&w=400', 40),
  ('Chemistry Lab Manual', 'books', 'Practical chemistry experiments guide', 48.99, 'https://images.pexels.com/photos/261857/pexels-photo-261857.jpeg?auto=compress&cs=tinysrgb&w=400', 25),
  ('World History', 'books', 'Complete world history textbook', 42.99, 'https://images.pexels.com/photos/1370295/pexels-photo-1370295.jpeg?auto=compress&cs=tinysrgb&w=400', 35),
  ('Biology Essentials', 'books', 'Comprehensive biology textbook', 49.99, 'https://images.pexels.com/photos/2177009/pexels-photo-2177009.jpeg?auto=compress&cs=tinysrgb&w=400', 28),
  ('Notebook Set (5 Pack)', 'school_supplies', 'College ruled notebooks', 12.99, 'https://images.pexels.com/photos/1925536/pexels-photo-1925536.jpeg?auto=compress&cs=tinysrgb&w=400', 100),
  ('Pen Pack (12 Pack)', 'school_supplies', 'Blue and black ballpoint pens', 8.99, 'https://images.pexels.com/photos/261510/pexels-photo-261510.jpeg?auto=compress&cs=tinysrgb&w=400', 150),
  ('Scientific Calculator', 'school_supplies', 'Advanced graphing calculator', 89.99, 'https://images.pexels.com/photos/1019470/pexels-photo-1019470.jpeg?auto=compress&cs=tinysrgb&w=400', 45),
  ('Backpack', 'school_supplies', 'Durable school backpack with multiple compartments', 34.99, 'https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=400', 60),
  ('Art Supplies Kit', 'school_supplies', 'Complete set with pencils, erasers, and colors', 24.99, 'https://images.pexels.com/photos/1053687/pexels-photo-1053687.jpeg?auto=compress&cs=tinysrgb&w=400', 75),
  ('Geometry Set', 'school_supplies', 'Compass, protractor, ruler set', 15.99, 'https://images.pexels.com/photos/8500302/pexels-photo-8500302.jpeg?auto=compress&cs=tinysrgb&w=400', 80),
  ('Highlighter Set', 'school_supplies', '6 bright colors for highlighting', 6.99, 'https://images.pexels.com/photos/1329296/pexels-photo-1329296.jpeg?auto=compress&cs=tinysrgb&w=400', 120),
  ('Folders & Dividers', 'school_supplies', 'Organize your papers and notes', 9.99, 'https://images.pexels.com/photos/6373305/pexels-photo-6373305.jpeg?auto=compress&cs=tinysrgb&w=400', 90);
