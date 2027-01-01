-- =========================================================================
-- GHARDWAR (ઘરદ્વાર) - ROLE MANAGEMENT, SHOPS, DELIVERY & RLS POLICIES
-- TechManjari / Blinkit for Villages Architecture
-- =========================================================================

-- 1. Create Role Enum Type
DO $$ 
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'user_role') THEN
    CREATE TYPE user_role AS ENUM ('customer', 'delivery', 'shopkeeper', 'admin');
  END IF;
END $$;

-- 2. Enhance or Create Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  phone TEXT UNIQUE,
  village_id UUID,
  role user_role NOT NULL DEFAULT 'customer',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Ensure role column exists if profiles already existed
DO $$ 
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_schema = 'public' AND table_name = 'profiles' AND column_name = 'role'
  ) THEN
    ALTER TABLE public.profiles ADD COLUMN role user_role NOT NULL DEFAULT 'customer';
  END IF;
END $$;

-- 3. Shops Table (દુકાનદાર - નવું રજીસ્ટ્રેશન 'pending' તરીકે થશે જ્યાં સુધી એડમિન મંજૂરી ન આપે)
CREATE TABLE IF NOT EXISTS public.shops (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  shop_name TEXT NOT NULL,
  address TEXT NOT NULL,
  village_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  gst_number TEXT,
  opening_hours TEXT DEFAULT 'સવારે 8:00 થી રાત્રે 8:30',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'suspended')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Delivery Partners Table (ડિલિવરી બોય - શરૂઆતમાં 'pending' સ્ટેટસ)
CREATE TABLE IF NOT EXISTS public.delivery_partners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  vehicle_type TEXT NOT NULL DEFAULT 'મોટરસાયકલ / સ્કૂટર',
  vehicle_number TEXT NOT NULL,
  assigned_villages TEXT[] DEFAULT ARRAY['વિહાર', 'અંબોડ', 'છત્રાલ'],
  is_online BOOLEAN NOT NULL DEFAULT FALSE,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'suspended')),
  total_cash_collected NUMERIC(10, 2) DEFAULT 0.00,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Order Assignments Table (ડિલિવરી પાર્ટનરને ઓર્ડર સોંપણી)
CREATE TABLE IF NOT EXISTS public.order_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL, -- references orders(id)
  delivery_partner_id UUID NOT NULL REFERENCES public.delivery_partners(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'assigned' CHECK (status IN ('assigned', 'accepted', 'picked_up', 'delivered', 'cancelled')),
  cash_collected NUMERIC(10, 2) DEFAULT 0.00,
  assigned_at TIMESTAMPTZ DEFAULT NOW(),
  accepted_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ
);

-- 6. Helper Function: Get Current User Role from JWT/Database
CREATE OR REPLACE FUNCTION public.get_current_user_role()
RETURNS user_role AS $$
  SELECT role FROM public.profiles WHERE id = auth.uid();
$$ LANGUAGE sql STABLE SECURITY DEFINER;

-- =========================================================================
-- 7. ROW LEVEL SECURITY (RLS) POLICIES
-- Frontend પર ક્યારેય ભરોસો ન રાખવો, ડેટાબેઝ લેવલ પર જ રોલ ચેક થશે
-- =========================================================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shops ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.delivery_partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_assignments ENABLE ROW LEVEL SECURITY;

-- A. Profiles Policies
CREATE POLICY "Users can view own profile" 
ON public.profiles FOR SELECT 
USING (auth.uid() = id OR public.get_current_user_role() = 'admin');

CREATE POLICY "Users can update own profile" 
ON public.profiles FOR UPDATE 
USING (auth.uid() = id);

-- B. Shops Policies
CREATE POLICY "Public can view active approved shops"
ON public.shops FOR SELECT
USING (status = 'active' OR owner_id = auth.uid() OR public.get_current_user_role() = 'admin');

CREATE POLICY "Shop owners can create shop application"
ON public.shops FOR INSERT
WITH CHECK (owner_id = auth.uid());

CREATE POLICY "Shop owners can update own shop details"
ON public.shops FOR UPDATE
USING (owner_id = auth.uid() OR public.get_current_user_role() = 'admin');

-- C. Delivery Partners Policies
CREATE POLICY "Delivery partner can view own partner profile"
ON public.delivery_partners FOR SELECT
USING (user_id = auth.uid() OR public.get_current_user_role() = 'admin');

CREATE POLICY "Delivery partner can register application"
ON public.delivery_partners FOR INSERT
WITH CHECK (user_id = auth.uid());

CREATE POLICY "Delivery partner can update online status and location"
ON public.delivery_partners FOR UPDATE
USING (user_id = auth.uid() OR public.get_current_user_role() = 'admin');

-- D. Order Assignments Policies
CREATE POLICY "Delivery partner can only view assigned orders"
ON public.order_assignments FOR SELECT
USING (
  delivery_partner_id IN (SELECT id FROM public.delivery_partners WHERE user_id = auth.uid())
  OR public.get_current_user_role() = 'admin'
);

CREATE POLICY "Delivery partner can update assigned order status"
ON public.order_assignments FOR UPDATE
USING (
  delivery_partner_id IN (SELECT id FROM public.delivery_partners WHERE user_id = auth.uid())
  OR public.get_current_user_role() = 'admin'
);
