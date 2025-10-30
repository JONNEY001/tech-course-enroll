
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const { phone, amount, courseId, studentName } = await req.json()
    
    // Format phone number for M-Pesa (remove leading 0 and add 254)
    const formattedPhone = phone.startsWith('0') ? '254' + phone.slice(1) : phone
    
    // M-Pesa STK Push simulation
    const mpesaResponse = {
      success: true,
      message: `Payment request sent to ${formattedPhone} for KES ${amount}`,
      transactionId: `TXN${Date.now()}`,
      recipientNumber: '0769639203'
    }

    console.log(`M-Pesa payment initiated: ${amount} KES from ${formattedPhone} to 0769639203`)
    
    return new Response(
      JSON.stringify(mpesaResponse),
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
