-- Create users table for CRM
CREATE TABLE IF NOT EXISTS public.users (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  number TEXT NOT NULL UNIQUE,
  name TEXT,
  bot_status TEXT NOT NULL DEFAULT 'active',
  first_message_date TIMESTAMP WITH TIME ZONE,
  last_message_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create bookings table
CREATE TABLE IF NOT EXISTS public.bookings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_number TEXT NOT NULL,
  name TEXT,
  date TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create stats_daily table
CREATE TABLE IF NOT EXISTS public.stats_daily (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  day DATE NOT NULL UNIQUE,
  total_messages INTEGER DEFAULT 0,
  total_users INTEGER DEFAULT 0,
  new_users INTEGER DEFAULT 0,
  bookings_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stats_daily ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users
CREATE POLICY "Allow all operations on users"
  ON public.users FOR ALL
  USING (true)
  WITH CHECK (true);

-- RLS Policies for bookings
CREATE POLICY "Allow all operations on bookings"
  ON public.bookings FOR ALL
  USING (true)
  WITH CHECK (true);

-- RLS Policies for stats_daily
CREATE POLICY "Allow all operations on stats_daily"
  ON public.stats_daily FOR ALL
  USING (true)
  WITH CHECK (true);

-- Function to update daily stats
CREATE OR REPLACE FUNCTION public.update_daily_stats()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_today DATE := CURRENT_DATE;
  v_total_messages INTEGER;
  v_total_users INTEGER;
  v_new_users INTEGER;
  v_bookings_count INTEGER;
BEGIN
  -- Calculate total messages for today (using from_number from existing messages table)
  SELECT COUNT(*)
  INTO v_total_messages
  FROM messages
  WHERE DATE(created_at) = v_today;

  -- Calculate total users who sent messages today
  SELECT COUNT(DISTINCT from_number)
  INTO v_total_users
  FROM messages
  WHERE DATE(created_at) = v_today;

  -- Calculate new users (first message today)
  SELECT COUNT(*)
  INTO v_new_users
  FROM users
  WHERE DATE(first_message_date) = v_today;

  -- Calculate bookings count for today
  SELECT COUNT(*)
  INTO v_bookings_count
  FROM bookings
  WHERE DATE(created_at) = v_today;

  -- Insert or update stats_daily
  INSERT INTO stats_daily (day, total_messages, total_users, new_users, bookings_count)
  VALUES (v_today, v_total_messages, v_total_users, v_new_users, v_bookings_count)
  ON CONFLICT (day)
  DO UPDATE SET
    total_messages = EXCLUDED.total_messages,
    total_users = EXCLUDED.total_users,
    new_users = EXCLUDED.new_users,
    bookings_count = EXCLUDED.bookings_count;
END;
$$;

-- Function to handle new message
CREATE OR REPLACE FUNCTION public.handle_new_message()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Update or create user (using from_number from existing messages table)
  INSERT INTO users (number, first_message_date, last_message_date)
  VALUES (NEW.from_number, NEW.created_at, NEW.created_at)
  ON CONFLICT (number)
  DO UPDATE SET
    last_message_date = NEW.created_at;

  -- Update daily stats
  PERFORM update_daily_stats();

  RETURN NEW;
END;
$$;

-- Drop existing trigger if exists
DROP TRIGGER IF EXISTS on_message_created ON messages;

-- Trigger for new messages
CREATE TRIGGER on_message_created
  AFTER INSERT ON messages
  FOR EACH ROW
  EXECUTE FUNCTION handle_new_message();

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_messages_created_at ON messages(created_at);
CREATE INDEX IF NOT EXISTS idx_messages_from_number ON messages(from_number);
CREATE INDEX IF NOT EXISTS idx_users_number ON users(number);
CREATE INDEX IF NOT EXISTS idx_bookings_created_at ON bookings(created_at);