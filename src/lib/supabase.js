import { createClient } from '@supabase/supabase-js'

const supabaseUrl = "https://qnpqccybcvlbmkvbztwa.supabase.co"
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFucHFjY3liY3ZsYm1rdmJ6dHdhIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM5OTYwMDEsImV4cCI6MjA4OTU3MjAwMX0.cs_C4ZQMxkcdKN_C0hFvxhZir6sZQya768Y8yLYM_WI"

export const supabase = createClient(supabaseUrl, supabaseKey)