-- Create properties table
CREATE TABLE IF NOT EXISTS properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT,
  price DECIMAL(12, 2) NOT NULL,
  bedrooms INTEGER NOT NULL,
  bathrooms DECIMAL(3, 1) NOT NULL,
  sqft INTEGER NOT NULL,
  location TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  property_type TEXT NOT NULL CHECK (property_type IN ('house', 'apartment', 'condo', 'townhouse', 'villa', 'penthouse', 'estate')),
  status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'pending', 'sold')),
  featured BOOLEAN DEFAULT false,
  images TEXT[] DEFAULT '{}',
  amenities TEXT[] DEFAULT '{}',
  year_built INTEGER,
  lot_size INTEGER,
  garage_spaces INTEGER DEFAULT 0,
  agent_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create saved_properties table (user-property relationship)
CREATE TABLE IF NOT EXISTS saved_properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, property_id)
);

-- Create inquiries table
CREATE TABLE IF NOT EXISTS inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  message TEXT NOT NULL,
  inquiry_type TEXT DEFAULT 'general' CHECK (inquiry_type IN ('general', 'viewing', 'offer', 'information')),
  preferred_date TIMESTAMP WITH TIME ZONE,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'scheduled', 'completed', 'cancelled')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create agents table (extends profiles)
CREATE TABLE IF NOT EXISTS agents (
  id UUID PRIMARY KEY REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT,
  bio TEXT,
  specialty TEXT[] DEFAULT '{}',
  phone TEXT,
  office_location TEXT,
  license_number TEXT,
  years_experience INTEGER,
  properties_sold INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS on all tables
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE agents ENABLE ROW LEVEL SECURITY;

-- RLS Policies for properties (T2: public read, auth write)
CREATE POLICY "public_read_properties" ON properties FOR SELECT USING (true);
CREATE POLICY "agents_insert_properties" ON properties FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "agents_update_own_properties" ON properties FOR UPDATE USING (agent_id = auth.uid());
CREATE POLICY "agents_delete_own_properties" ON properties FOR DELETE USING (agent_id = auth.uid());

-- RLS Policies for saved_properties (T1: private user data)
CREATE POLICY "select_own_saved" ON saved_properties FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "insert_own_saved" ON saved_properties FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "delete_own_saved" ON saved_properties FOR DELETE USING (auth.uid() = user_id);

-- RLS Policies for inquiries (T2: public create, users see their own)
CREATE POLICY "public_create_inquiries" ON inquiries FOR INSERT WITH CHECK (true);
CREATE POLICY "users_see_own_inquiries" ON inquiries FOR SELECT USING (auth.uid() = user_id OR auth.uid() IN (SELECT agent_id FROM properties WHERE id = property_id));
CREATE POLICY "users_update_own_inquiries" ON inquiries FOR UPDATE USING (auth.uid() = user_id);

-- RLS Policies for agents (T2: public read, auth update own)
CREATE POLICY "public_read_agents" ON agents FOR SELECT USING (is_active = true);
CREATE POLICY "agents_update_own" ON agents FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "agents_insert_own" ON agents FOR INSERT WITH CHECK (auth.uid() = id);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_properties_city ON properties(city);
CREATE INDEX IF NOT EXISTS idx_properties_price ON properties(price);
CREATE INDEX IF NOT EXISTS idx_properties_bedrooms ON properties(bedrooms);
CREATE INDEX IF NOT EXISTS idx_properties_featured ON properties(featured);
CREATE INDEX IF NOT EXISTS idx_properties_agent_id ON properties(agent_id);
CREATE INDEX IF NOT EXISTS idx_saved_properties_user_id ON saved_properties(user_id);
CREATE INDEX IF NOT EXISTS idx_inquiries_property_id ON inquiries(property_id);
CREATE INDEX IF NOT EXISTS idx_inquiries_user_id ON inquiries(user_id);

-- Insert sample luxury properties
INSERT INTO properties (title, description, price, bedrooms, bathrooms, sqft, location, city, state, property_type, featured, images, amenities, year_built, lot_size, garage_spaces) VALUES
('Oceanfront Estate', 'Spectacular oceanfront estate with panoramic views, infinity pool, and private beach access. This architectural masterpiece features floor-to-ceiling windows, a gourmet chef''s kitchen, and luxurious master suite.', 8950000.00, 6, 7.5, 8500, '1247 Pacific Coast Highway', 'Malibu', 'California', 'estate', true, 
  ARRAY['/generated/oceanfront-estate-1.png', '/generated/oceanfront-estate-2.png', '/generated/oceanfront-estate-3.png', '/generated/oceanfront-estate-4.png'],
  ARRAY['Ocean View', 'Infinity Pool', 'Private Beach', 'Home Theater', 'Wine Cellar', 'Smart Home'], 2020, 25000, 4),

('Modern Downtown Penthouse', 'Stunning penthouse atop the city''s most prestigious tower. Features a private rooftop terrace with 360-degree city views, Italian marble throughout, and state-of-the-art technology.', 5750000.00, 4, 4.5, 4800, '888 Grand Avenue, Tower Suite', 'Los Angeles', 'California', 'penthouse', true,
  ARRAY['/generated/downtown-penthouse-1.png', '/generated/downtown-penthouse-2.png', '/generated/downtown-penthouse-3.png'],
  ARRAY['Rooftop Terrace', 'City Views', 'Concierge Service', 'Fitness Center', 'Valet Parking', 'Smart Home'], 2021, 0, 3),

('Mediterranean Villa', 'Exquisite Mediterranean-style villa in exclusive guard-gated community. Showcases custom ironwork, imported stone, courtyard with fountain, and resort-style pool with spa.', 6200000.00, 5, 6.0, 7200, '42 Vista del Mar', 'Newport Beach', 'California', 'villa', true,
  ARRAY['/generated/mediterranean-villa-1.png', '/generated/mediterranean-villa-2.png', '/generated/mediterranean-villa-3.png', '/generated/mediterranean-villa-4.png'],
  ARRAY['Guard Gated', 'Pool & Spa', 'Wine Cellar', 'Home Office', 'Outdoor Kitchen', 'Mountain Views'], 2019, 18000, 3),

('Historic Brownstone', 'Meticulously restored historic brownstone in the heart of Brooklyn Heights. Preserves original architectural details while offering modern luxury amenities and a private garden.', 7800000.00, 5, 5.5, 6500, '234 Columbia Heights', 'Brooklyn', 'New York', 'townhouse', true,
  ARRAY['/generated/historic-brownstone-1.png', '/generated/historic-brownstone-2.png', '/generated/historic-brownstone-3.png'],
  ARRAY['Historic Details', 'Private Garden', 'Chef Kitchen', 'Home Theater', 'Wine Storage', 'Smart Home'], 1890, 5000, 2),

('Contemporary Masterpiece', 'Award-winning contemporary home designed by renowned architect. Features soaring ceilings, walls of glass, and seamless indoor-outdoor living with mountain views.', 4950000.00, 4, 5.0, 5600, '1563 Skyline Drive', 'Beverly Hills', 'California', 'house', false,
  ARRAY['/generated/contemporary-masterpiece-1.png', '/generated/contemporary-masterpiece-2.png'],
  ARRAY['Mountain Views', 'Designer Kitchen', 'Pool & Spa', 'Smart Home', 'Home Gym', 'Office'], 2022, 15000, 3),

('Waterfront Condo', 'Luxurious waterfront condominium with marina views and premium finishes. Open concept living with chef''s kitchen, spa-like bathrooms, and private balcony.', 2850000.00, 3, 3.5, 3200, '777 Harbor Drive, Unit 1501', 'Miami', 'Florida', 'condo', false,
  ARRAY['/generated/waterfront-condo-1.png', '/generated/waterfront-condo-2.png', '/generated/waterfront-condo-3.png'],
  ARRAY['Marina Views', 'Concierge', 'Pool Deck', 'Fitness Center', 'Spa', 'Valet'], 2021, 0, 2),

('Ranch Estate', 'Expansive ranch estate on 50 acres with mountain views. Main residence, guest house, equestrian facilities, vineyard, and private lake. Ultimate luxury retreat.', 12500000.00, 7, 8.0, 12000, '5000 Mountain Ranch Road', 'Napa', 'California', 'estate', true,
  ARRAY['/generated/ranch-estate-1.png', '/generated/ranch-estate-2.png', '/generated/ranch-estate-3.png', '/generated/ranch-estate-4.png'],
  ARRAY['Mountain Views', 'Vineyard', 'Equestrian', 'Guest House', 'Private Lake', 'Wine Cellar'], 2018, 2178000, 6),

('Urban Loft', 'Converted warehouse loft in trendy arts district. Exposed brick, soaring ceilings, custom steel windows, and rooftop terrace. Perfect for the modern collector.', 3400000.00, 3, 3.0, 4000, '1800 Factory Street, Loft 5', 'Los Angeles', 'California', 'apartment', false,
  ARRAY['/generated/urban-loft-1.png', '/generated/urban-loft-2.png'],
  ARRAY['Exposed Brick', 'High Ceilings', 'Rooftop Terrace', 'Art District', 'Secure Parking', 'Storage'], 2020, 0, 2),

('Golf Course Villa', 'Spectacular villa overlooking the 18th hole of championship golf course. Mediterranean architecture, negative-edge pool, outdoor entertaining areas.', 5600000.00, 5, 6.5, 7800, '888 Fairway Drive', 'Scottsdale', 'Arizona', 'villa', false,
  ARRAY['/generated/golf-villa-1.png', '/generated/golf-villa-2.png', '/generated/golf-villa-3.png'],
  ARRAY['Golf Course', 'Pool', 'Outdoor Kitchen', 'Wine Room', 'Home Theater', 'Guest Casita'], 2021, 20000, 4),

('Skyline Penthouse', 'Ultra-luxury penthouse with floor-to-ceiling windows showcasing breathtaking city skyline. Private elevator, multiple terraces, and world-class amenities.', 9200000.00, 5, 5.5, 6200, '100 East 53rd Street, PH-A', 'New York', 'New York', 'penthouse', true,
  ARRAY['/generated/skyline-penthouse-1.png', '/generated/skyline-penthouse-2.png', '/generated/skyline-penthouse-3.png', '/generated/skyline-penthouse-4.png'],
  ARRAY['Skyline Views', 'Private Elevator', 'Multiple Terraces', 'Concierge', 'Spa', 'Wine Storage'], 2022, 0, 3),

('Coastal Retreat', 'Serene coastal retreat with direct beach access. Designed for indoor-outdoor living with disappearing walls, outdoor shower, and sunset views from every room.', 4200000.00, 4, 4.5, 4500, '2500 Beach Road', 'Santa Barbara', 'California', 'house', false,
  ARRAY['/generated/coastal-retreat-1.png', '/generated/coastal-retreat-2.png'],
  ARRAY['Beach Access', 'Ocean Views', 'Outdoor Living', 'Pool', 'Fire Pit', 'Smart Home'], 2020, 8000, 2),

('Downtown High-Rise', 'Sophisticated high-rise residence in premier building. Marble entry, custom millwork, automated shades, and wraparound terrace with city lights.', 3950000.00, 3, 3.5, 3800, '200 West Street, Unit 4200', 'New York', 'New York', 'condo', false,
  ARRAY['/generated/downtown-highrise-1.png', '/generated/downtown-highrise-2.png', '/generated/downtown-highrise-3.png'],
  ARRAY['City Views', 'Marble Finishes', 'Terrace', 'Doorman', 'Gym', 'Parking'], 2021, 0, 2);