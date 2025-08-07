# Lead Capture Application

## Issue

**Problem**: The lead capture form was only sending confirmation emails but not storing the lead data in the Supabase database.

**Solution**: 
- Created a new Supabase function `storeLead` in `src/integrations/supabase/store-lead.ts` to handle lead data insertion
- Integrated the function into `LeadCaptureForm.tsx` to store form data before sending confirmation emails
- Added proper error handling for database operations
- Ensured type safety with TypeScript interfaces

**Files Modified**:
- `src/integrations/supabase/store-lead.ts` (new file)
- `src/components/LeadCaptureForm.tsx` (updated)

---

A modern lead capture application built with React, TypeScript, and Supabase for storing and managing lead data.

## Features

- **Lead Capture Form**: Collect name, email, and industry information
- **Real-time Validation**: Client-side form validation with error handling
- **Supabase Integration**: Store leads in PostgreSQL database
- **Email Confirmation**: Send confirmation emails via Supabase Edge Functions
- **Modern UI**: Built with Tailwind CSS and shadcn/ui components
- **TypeScript**: Full type safety throughout the application

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **Email**: Supabase Edge Functions
- **State Management**: Zustand

## Database Schema

The application uses a `leads` table with the following structure:

```sql
CREATE TABLE leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  industry TEXT,
  session_id TEXT,
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd expert-test
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```



. **Start development server**
   ```bash
   npm run dev
   ```

## Project Structure

```
src/
├── components/
│   ├── LeadCaptureForm.tsx    # Main lead capture form
│   ├── LeadCapturePage.tsx    # Page wrapper
│   └── ui/                    # shadcn/ui components
├── integrations/
│   └── supabase/
│       ├── client.ts          # Supabase client configuration
│       ├── store-lead.ts      # Lead storage function
│       └── types.ts           # Database types
├── lib/
│   ├── lead-store.ts          # Zustand store for leads
│   ├── validation.ts          # Form validation utilities
│   └── utils.ts               # Utility functions
└── pages/
    └── Index.tsx              # Main application page
```

## Key Components

### LeadCaptureForm
- Handles form submission and validation
- Integrates with Supabase for data storage
- Sends confirmation emails via Edge Functions
- Provides user feedback and error handling

### storeLead Function
```typescript
export async function storeLead(lead: LeadInsert) {
  const { data, error } = await supabase
    .from('leads')
    .insert([{
      name: lead.name,
      email: lead.email,
      industry: lead.industry,
      session_id: lead.session_id ?? null,
      submitted_at: new Date().toISOString(),
    }])
    .select();
  return { data, error };
}
```

## API Endpoints

### Supabase Edge Functions
- `send-confirmation`: Sends confirmation emails to leads

## Development

- **Type Safety**: Full TypeScript support with generated database types
- **Error Handling**: Comprehensive error handling for database and API calls
- **Validation**: Client-side validation with custom validation rules
- **Responsive Design**: Mobile-first approach with Tailwind CSS

## Deployment

The application can be deployed to any static hosting service (Vercel, Netlify, etc.) with proper environment variable configuration for Supabase credentials.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License
