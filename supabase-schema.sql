-- BrightWorld 3D Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Accounts table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS accounts (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  subscription_type TEXT NOT NULL DEFAULT 'FREE' CHECK (subscription_type IN ('FREE', 'SUN_PASS_SINGLE', 'SUN_PASS_FAMILY')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Child profiles table
CREATE TABLE IF NOT EXISTS children (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  parent_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  age INTEGER NOT NULL CHECK (age >= 3 AND age <= 13),
  age_band TEXT NOT NULL CHECK (age_band IN ('PREK_K', 'G1_2', 'G3_4', 'G5_6', 'G7_8')),
  difficulty_level INTEGER NOT NULL CHECK (difficulty_level >= 1 AND difficulty_level <= 10),
  avatar_config_id TEXT,
  sun_bitz INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Progress tracking table
CREATE TABLE IF NOT EXISTS lesson_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  child_id UUID NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  subject TEXT NOT NULL CHECK (subject IN ('math', 'reading', 'science', 'art', 'pe', 'music', 'history')),
  difficulty_level INTEGER NOT NULL,
  score_percentage DECIMAL(3,2) NOT NULL CHECK (score_percentage >= 0 AND score_percentage <= 1),
  sun_bitz_earned INTEGER NOT NULL DEFAULT 0,
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Streaks table
CREATE TABLE IF NOT EXISTS streaks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  child_id UUID NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  subject TEXT NOT NULL CHECK (subject IN ('math', 'reading', 'science', 'art', 'pe', 'music', 'history')),
  current_streak INTEGER NOT NULL DEFAULT 0,
  longest_streak INTEGER NOT NULL DEFAULT 0,
  last_activity_date DATE,
  UNIQUE(child_id, subject)
);

-- Cosmetics/shop items ownership
CREATE TABLE IF NOT EXISTS owned_cosmetics (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  child_id UUID NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  item_id TEXT NOT NULL,
  purchased_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(child_id, item_id)
);

-- Row Level Security (RLS) Policies

-- Accounts: users can only see/edit their own account
ALTER TABLE accounts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own account" ON accounts
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own account" ON accounts
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own account" ON accounts
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Children: users can only see/edit their own children
ALTER TABLE children ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own children" ON children
  FOR SELECT USING (auth.uid() = parent_id);

CREATE POLICY "Users can insert own children" ON children
  FOR INSERT WITH CHECK (auth.uid() = parent_id);

CREATE POLICY "Users can update own children" ON children
  FOR UPDATE USING (auth.uid() = parent_id);

CREATE POLICY "Users can delete own children" ON children
  FOR DELETE USING (auth.uid() = parent_id);

-- Lesson progress: users can only see progress for their children
ALTER TABLE lesson_progress ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view children's progress" ON lesson_progress
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM children
      WHERE children.id = lesson_progress.child_id
      AND children.parent_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert children's progress" ON lesson_progress
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM children
      WHERE children.id = lesson_progress.child_id
      AND children.parent_id = auth.uid()
    )
  );

-- Streaks: users can only see streaks for their children
ALTER TABLE streaks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view children's streaks" ON streaks
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM children
      WHERE children.id = streaks.child_id
      AND children.parent_id = auth.uid()
    )
  );

CREATE POLICY "Users can manage children's streaks" ON streaks
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM children
      WHERE children.id = streaks.child_id
      AND children.parent_id = auth.uid()
    )
  );

-- Owned cosmetics: users can only see cosmetics for their children
ALTER TABLE owned_cosmetics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view children's cosmetics" ON owned_cosmetics
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM children
      WHERE children.id = owned_cosmetics.child_id
      AND children.parent_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert children's cosmetics" ON owned_cosmetics
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM children
      WHERE children.id = owned_cosmetics.child_id
      AND children.parent_id = auth.uid()
    )
  );

-- Triggers for updated_at timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_accounts_updated_at BEFORE UPDATE ON accounts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_children_updated_at BEFORE UPDATE ON children
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to auto-create account on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO accounts (id, email, subscription_type)
  VALUES (NEW.id, NEW.email, 'FREE');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Indexes for performance
CREATE INDEX idx_children_parent_id ON children(parent_id);
CREATE INDEX idx_lesson_progress_child_id ON lesson_progress(child_id);
CREATE INDEX idx_streaks_child_id ON streaks(child_id);
CREATE INDEX idx_owned_cosmetics_child_id ON owned_cosmetics(child_id);
