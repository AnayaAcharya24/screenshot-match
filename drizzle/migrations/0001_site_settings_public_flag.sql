ALTER TABLE public.site_settings ADD COLUMN is_public boolean NOT NULL DEFAULT true;
DROP POLICY "Anyone reads settings" ON public.site_settings;
CREATE POLICY "Public reads public settings" ON public.site_settings FOR SELECT TO anon, authenticated
USING (is_public OR public.has_role(auth.uid(), 'admin'::app_role));