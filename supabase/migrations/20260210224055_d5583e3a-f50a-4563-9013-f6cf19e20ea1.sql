
-- Fix newsletter security: remove public SELECT, tighten INSERT with rate limiting

-- Drop existing permissive policies
DROP POLICY IF EXISTS "Anyone can subscribe to newsletter" ON public.newsletter_subscribers;
DROP POLICY IF EXISTS "Users can view subscriptions by email" ON public.newsletter_subscribers;

-- Create restrictive INSERT-only policy (no need for SELECT for anonymous users)
CREATE POLICY "Anyone can insert newsletter subscription"
ON public.newsletter_subscribers
FOR INSERT
WITH CHECK (true);

-- No SELECT policy for anonymous users - emails should not be publicly readable
-- Admin access via service role key bypasses RLS

-- Create a rate limiting function
CREATE OR REPLACE FUNCTION public.check_newsletter_rate_limit()
RETURNS TRIGGER AS $$
BEGIN
  -- Check if this email was subscribed in the last 5 minutes (prevent spam)
  IF EXISTS (
    SELECT 1 FROM public.newsletter_subscribers
    WHERE email = NEW.email
    AND subscribed_at > now() - interval '5 minutes'
  ) THEN
    RAISE EXCEPTION 'Rate limit exceeded. Please try again later.';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Create trigger for rate limiting
CREATE TRIGGER newsletter_rate_limit
BEFORE INSERT ON public.newsletter_subscribers
FOR EACH ROW
EXECUTE FUNCTION public.check_newsletter_rate_limit();
