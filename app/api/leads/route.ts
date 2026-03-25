import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';
import { z } from 'zod';

// Input Validation Schema
const LeadSchema = z.object({
  full_name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  phone: z.string().optional(),
  company: z.string().optional(),
  service_interest: z.string(),
  message: z.string().optional()
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate input payload
    const parsedData = LeadSchema.parse(body);

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      console.warn("Supabase credentials missing. Mocking success for dev.");
      return NextResponse.json({ success: true, mocked: true }, { status: 200 });
    }

    const supabase = createClient(supabaseUrl, supabaseKey);

    // Insert into DB
    const { error } = await supabase.from('leads').insert([{
      full_name: parsedData.full_name,
      email: parsedData.email,
      phone: parsedData.phone,
      company: parsedData.company,
      service_interest: parsedData.service_interest,
      message: parsedData.message,
      status: 'new'
    }]);

    if (error) {
      console.error("Supabase insert error:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true }, { status: 200 });

  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: (err as any).errors[0].message }, { status: 400 });
    }
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
