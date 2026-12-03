CREATE POLICY "Public can read Moshile website assets"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'moshile-enterprise-public');