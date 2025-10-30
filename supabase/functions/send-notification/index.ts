
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { type, data } = await req.json()
    
    // Send email notification to you
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${Deno.env.get('RESEND_API_KEY')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'notifications@kartelotechskills.com',
        to: ['jonneykartelo@gmail.com'],
        subject: `New ${type} - Kartelo Technology Skills`,
        html: generateEmailHTML(type, data),
      }),
    })

    return new Response(
      JSON.stringify({ success: true }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
    )
  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400 
      }
    )
  }
})

function generateEmailHTML(type: string, data: any) {
  if (type === 'contact') {
    return `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Subject:</strong> ${data.subject}</p>
      <p><strong>Message:</strong> ${data.message}</p>
    `
  } else if (type === 'enrollment') {
    return `
      <h2>New Course Enrollment</h2>
      <p><strong>Student Name:</strong> ${data.studentName}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Course:</strong> ${data.courseTitle}</p>
      <p><strong>Price:</strong> KES ${data.price}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <p>Payment will be processed through M-Pesa to 0769639203</p>
    `
  }
}
