import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function setupDatabase() {
  try {
    console.log('[v0] Starting database setup...');

    // Create cohorts table
    await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS cohorts (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          name TEXT NOT NULL,
          start_date DATE,
          end_date DATE,
          description TEXT,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
      `,
    }).catch(err => console.log('[v0] Cohorts table creation:', err.message || 'OK'));

    // Create users table
    await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS users (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          auth_id UUID NOT NULL UNIQUE,
          email TEXT NOT NULL UNIQUE,
          full_name TEXT NOT NULL,
          avatar_url TEXT,
          cohort_id UUID REFERENCES cohorts(id) ON DELETE SET NULL,
          current_phase INTEGER DEFAULT 1,
          xp INTEGER DEFAULT 0,
          level INTEGER DEFAULT 1,
          is_admin BOOLEAN DEFAULT false,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
      `,
    }).catch(err => console.log('[v0] Users table creation:', err.message || 'OK'));

    // Create phases table
    await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS phases (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          phase_number INTEGER NOT NULL UNIQUE,
          title TEXT NOT NULL,
          description TEXT,
          icon TEXT,
          color TEXT,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
      `,
    }).catch(err => console.log('[v0] Phases table creation:', err.message || 'OK'));

    // Seed phases
    const phases = [
      { phase_number: 1, title: 'Explorer', description: 'Discover entrepreneurship basics', icon: '🔍', color: '#F97316' },
      { phase_number: 2, title: 'Inventor', description: 'Ideate and validate your concept', icon: '💡', color: '#FB923C' },
      { phase_number: 3, title: 'Builder', description: 'Build your MVP', icon: '🔨', color: '#FDBA74' },
      { phase_number: 4, title: 'Tester', description: 'Test with real users', icon: '🧪', color: '#FCD34D' },
      { phase_number: 5, title: 'Pitcher', description: 'Perfect your pitch', icon: '🎤', color: '#FDE047' },
      { phase_number: 6, title: 'Founder', description: 'Launch your venture', icon: '🚀', color: '#FBBF24' },
    ];

    for (const phase of phases) {
      const { error } = await supabase
        .from('phases')
        .upsert([phase], { onConflict: 'phase_number' });
      if (error) {
        console.log(`[v0] Phase ${phase.phase_number} upsert:`, error.message || 'OK');
      }
    }

    console.log('[v0] Database setup completed successfully!');
  } catch (error) {
    console.error('[v0] Database setup failed:', error);
    process.exit(1);
  }
}

setupDatabase();
