-- ================================
-- DATASETS
-- ================================
DROP TABLE IF EXISTS public.datasets CASCADE;

CREATE TABLE IF NOT EXISTS public.datasets (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  price_cents INTEGER NOT NULL, -- price in cents
  category TEXT NOT NULL,
  difficulty TEXT NOT NULL,
  size_gb DECIMAL(6,2) NOT NULL,
  file_count INTEGER NOT NULL,
  download_filename TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
  sample_1_url TEXT,
  sample_2_url TEXT
);

-- Sample datasets (upsert to avoid duplicates)
INSERT INTO public.datasets (id, title, description, price_cents, category, difficulty, size_gb, file_count, download_filename)
VALUES
  (1, 'Advanced Calculus Challenge Set', 'Multi-variable calculus problems with solutions and difficulty ratings.', 100, 'Mathematics', 'Expert', 2.30, 450, 'calculus-challenge-set.zip'),
  (2, 'Quantum Mechanics Problem Bank', 'Quantum physics problems covering wave functions, operators, and measurements.', 100, 'Physics', 'Advanced', 1.80, 320, 'quantum-mechanics-bank.zip')
ON CONFLICT (id) DO UPDATE
SET
  title = EXCLUDED.title,
  description = EXCLUDED.description,
  price_cents = EXCLUDED.price_cents,
  category = EXCLUDED.category,
  difficulty = EXCLUDED.difficulty,
  size_gb = EXCLUDED.size_gb,
  file_count = EXCLUDED.file_count,
  download_filename = EXCLUDED.download_filename;

-- ================================
-- PURCHASES (reset + create)
-- ================================
DROP TABLE IF EXISTS public.purchases CASCADE;

CREATE TABLE public.purchases (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  dataset_id INTEGER NOT NULL REFERENCES public.datasets(id) ON DELETE CASCADE,
  amount INTEGER NOT NULL, -- in cents
  stripe_session_id TEXT UNIQUE,
  paypal_order_id TEXT UNIQUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS purchases_user_id_idx ON public.purchases(user_id);
CREATE INDEX IF NOT EXISTS purchases_dataset_id_idx ON public.purchases(dataset_id);
CREATE INDEX IF NOT EXISTS purchases_stripe_session_id_idx ON public.purchases(stripe_session_id);
CREATE INDEX IF NOT EXISTS purchases_paypal_order_id_idx ON public.purchases(paypal_order_id);

-- Enable Row Level Security
ALTER TABLE public.purchases ENABLE ROW LEVEL SECURITY;

-- RLS: Users can only see and insert their own purchases
CREATE POLICY purchases_select_own 
  ON public.purchases FOR SELECT 
  USING (auth.uid() = user_id);

CREATE POLICY purchases_insert_own 
  ON public.purchases FOR INSERT 
  WITH CHECK (auth.uid() = user_id);

-- ================================
-- DOWNLOAD TOKENS (reset + create)
-- ================================
DROP TABLE IF EXISTS public.download_tokens CASCADE;

CREATE TABLE public.download_tokens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  purchase_id INTEGER NOT NULL REFERENCES public.purchases(id) ON DELETE CASCADE,
  token TEXT UNIQUE NOT NULL,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
  downloads_remaining INTEGER DEFAULT 5,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE public.download_tokens ENABLE ROW LEVEL SECURITY;

-- RLS: users can only access download tokens for their purchases
CREATE POLICY download_tokens_select_via_purchase 
  ON public.download_tokens FOR SELECT 
  USING (
    EXISTS (
      SELECT 1
      FROM public.purchases
      WHERE purchases.id = download_tokens.purchase_id
      AND purchases.user_id = auth.uid()
    )
  );

-- Indexes
CREATE INDEX IF NOT EXISTS download_tokens_token_idx ON public.download_tokens(token);
CREATE INDEX IF NOT EXISTS download_tokens_purchase_id_idx ON public.download_tokens(purchase_id);
