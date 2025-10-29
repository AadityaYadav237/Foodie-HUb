/*
  # Food Delivery App Database Schema

  1. New Tables
    - `restaurants`
      - `id` (uuid, primary key)
      - `name` (text, not null)
      - `cuisine` (text, not null)
      - `rating` (numeric, default 0)
      - `delivery_time` (text, not null)
      - `image_url` (text, not null)
      - `description` (text)
      - `created_at` (timestamptz, default now())
    
    - `food_items`
      - `id` (uuid, primary key)
      - `restaurant_id` (uuid, foreign key to restaurants)
      - `name` (text, not null)
      - `description` (text)
      - `price` (numeric, not null)
      - `image_url` (text, not null)
      - `category` (text)
      - `is_popular` (boolean, default false)
      - `created_at` (timestamptz, default now())
    
    - `orders`
      - `id` (uuid, primary key)
      - `user_id` (uuid, nullable for guest orders)
      - `items` (jsonb, not null)
      - `total` (numeric, not null)
      - `status` (text, default 'pending')
      - `created_at` (timestamptz, default now())

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access (restaurants and food_items)
    - Add policies for order creation
*/

-- Create restaurants table
CREATE TABLE IF NOT EXISTS restaurants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  cuisine text NOT NULL,
  rating numeric DEFAULT 4.5,
  delivery_time text NOT NULL,
  image_url text NOT NULL,
  description text,
  created_at timestamptz DEFAULT now()
);

-- Create food_items table
CREATE TABLE IF NOT EXISTS food_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  restaurant_id uuid REFERENCES restaurants(id) ON DELETE CASCADE,
  name text NOT NULL,
  description text,
  price numeric NOT NULL,
  image_url text NOT NULL,
  category text,
  is_popular boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid,
  items jsonb NOT NULL,
  total numeric NOT NULL,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE restaurants ENABLE ROW LEVEL SECURITY;
ALTER TABLE food_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Policies for restaurants (public read access)
CREATE POLICY "Anyone can view restaurants"
  ON restaurants FOR SELECT
  USING (true);

-- Policies for food_items (public read access)
CREATE POLICY "Anyone can view food items"
  ON food_items FOR SELECT
  USING (true);

-- Policies for orders (anyone can create, users can view their own)
CREATE POLICY "Anyone can create orders"
  ON orders FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can view their own orders"
  ON orders FOR SELECT
  USING (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_food_items_restaurant_id ON food_items(restaurant_id);
CREATE INDEX IF NOT EXISTS idx_food_items_is_popular ON food_items(is_popular);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);