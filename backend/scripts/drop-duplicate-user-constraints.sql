DO $$
DECLARE
  constraint_name text;
BEGIN
  FOR constraint_name IN
    SELECT conname FROM pg_constraint
    WHERE conrelid = '"Users"'::regclass
      AND contype = 'u'
      AND conname ~ '^Users_(username|email|password)_key[0-9]*$'
  LOOP
    EXECUTE format('ALTER TABLE "Users" DROP CONSTRAINT %I', constraint_name);
  END LOOP;
END $$;
