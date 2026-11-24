import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
  },
});

// Default tribute data when Supabase is not configured
export const defaultTributeData = {
  recipient_name: 'Isilda Januário',
  special_date: 'June 3',
  event_type: 'Birthday',
  welcome_title: 'My Dearest Isilda',
  welcome_message: `Today, on your special day, I wanted to give you something as unique and beautiful as you are. This is not just a message — it is a journey through moments, memories, and feelings that words alone could never fully express. Every piece of this experience was crafted with you in mind, because you deserve nothing less than something truly extraordinary.`,
  main_letter: `My Beloved Isilda,\n\nOn this day, as the world celebrates your existence, I find myself overwhelmed by the privilege of knowing you. Your presence in my life is the greatest gift I have ever received — a blessing that fills every corner of my heart with warmth and gratitude.\n\nFrom the first moment our paths crossed, I knew my life would never be the same. You brought colors I never knew existed, melodies I had never heard, and a love so profound it still takes my breath away. Your smile is the first thing I think of each morning and the last thing I hold in my heart each night.\n\nYour strength inspires me, your kindness humbles me, and your love transforms me. Every day with you is a reminder that the universe conspired to bring us together, and I am eternally grateful for that cosmic blessing.\n\nOn this special day, I want you to know that you are cherished beyond measure. You are my heart, my home, my forever.`,
  final_message: `Isilda, as this experience comes to a close, my heart remains full. You are the most precious gift in my life, and I am eternally grateful for every moment we share. May this year bring you as much joy as you bring to everyone around you. I love you more than words could ever express, more than all the stars in the sky, and more with each passing day. Forever yours.`,
  enabled_sections: [
    'opening',
    'welcome',
    'letter',
    'gallery',
    'timeline',
    'memory_tree',
    'memory_garden',
    'playlist',
    'surprise_video',
    'time_counter',
    'starry_sky',
    'confetti',
    'final_message',
  ],
};
