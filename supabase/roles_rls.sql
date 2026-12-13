-- =====================================================================
-- Luxury Farid — rôles admin (appliqué sur le projet bmesrxszlisoqdfzecus)
-- Rôles admin évolutifs : OWNER (propriétaire) et STORE_ADMIN (client).
-- Exécuter EN UNE SEULE TRANSACTION. Aucune donnée n'est supprimée.
-- =====================================================================
BEGIN;

-- 1) Table des rôles administrateurs --------------------------------
CREATE TABLE IF NOT EXISTS public.admin_roles (
  user_id    uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role       text NOT NULL CHECK (role IN ('owner', 'store_admin')),
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.admin_roles ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.admin_roles FROM anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.admin_roles TO authenticated;

-- Propriétaire : à ajouter manuellement après création du compte owner (voir docs).

-- 3) Fonctions d'aide (SECURITY DEFINER : lisent la table sans boucle RLS)
CREATE OR REPLACE FUNCTION public.is_owner() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.admin_roles WHERE user_id = auth.uid() AND role = 'owner');
$$;

CREATE OR REPLACE FUNCTION public.is_store_admin() RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.admin_roles WHERE user_id = auth.uid() AND role IN ('owner', 'store_admin'));
$$;

CREATE OR REPLACE FUNCTION public.admin_role() RETURNS text
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT role FROM public.admin_roles WHERE user_id = auth.uid();
$$;

REVOKE EXECUTE ON FUNCTION public.is_owner(), public.is_store_admin(), public.admin_role() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.is_owner(), public.is_store_admin(), public.admin_role() TO authenticated;

-- 4) Politiques de la table des rôles -------------------------------
-- Chacun lit SA ligne ; seul le Owner lit et gère toutes les lignes.
-- Un STORE_ADMIN ne peut ni ajouter, ni modifier, ni retirer un accès.
DROP POLICY IF EXISTS "Read own role" ON public.admin_roles;
CREATE POLICY "Read own role" ON public.admin_roles FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.is_owner());

DROP POLICY IF EXISTS "Owner manages roles" ON public.admin_roles;
CREATE POLICY "Owner manages roles" ON public.admin_roles FOR ALL TO authenticated
  USING (public.is_owner()) WITH CHECK (public.is_owner());

-- 5) Protection : il doit toujours rester au moins un Owner ---------
CREATE OR REPLACE FUNCTION public.protect_owner_role() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  IF (TG_OP = 'DELETE' AND OLD.role = 'owner')
     OR (TG_OP = 'UPDATE' AND OLD.role = 'owner' AND NEW.role <> 'owner') THEN
    IF NOT EXISTS (SELECT 1 FROM public.admin_roles WHERE role = 'owner' AND user_id <> OLD.user_id) THEN
      RAISE EXCEPTION 'Au moins un Owner doit subsister.';
    END IF;
  END IF;
  IF TG_OP = 'DELETE' THEN RETURN OLD; END IF;
  RETURN NEW;
END $$;

DROP TRIGGER IF EXISTS trg_protect_owner ON public.admin_roles;
CREATE TRIGGER trg_protect_owner BEFORE UPDATE OR DELETE ON public.admin_roles
  FOR EACH ROW EXECUTE FUNCTION public.protect_owner_role();

-- 6) Remplacer « tout utilisateur connecté » par « rôle admin » ------
-- Les politiques anon (lecture catalogue, commande invité) ne changent pas.

-- categories
DROP POLICY IF EXISTS "Owner write categories" ON public.categories;
DROP POLICY IF EXISTS "Owner update categories" ON public.categories;
DROP POLICY IF EXISTS "Owner delete categories" ON public.categories;
DROP POLICY IF EXISTS "Store admin manages categories" ON public.categories;
CREATE POLICY "Store admin manages categories" ON public.categories FOR ALL TO authenticated
  USING (public.is_store_admin()) WITH CHECK (public.is_store_admin());

-- products
DROP POLICY IF EXISTS "Owner insert products" ON public.products;
DROP POLICY IF EXISTS "Owner update products" ON public.products;
DROP POLICY IF EXISTS "Owner delete products" ON public.products;
DROP POLICY IF EXISTS "Store admin manages products" ON public.products;
CREATE POLICY "Store admin manages products" ON public.products FOR ALL TO authenticated
  USING (public.is_store_admin()) WITH CHECK (public.is_store_admin());

-- store_settings (réglages, bannières/contenu stockés ici)
DROP POLICY IF EXISTS "Owner insert settings" ON public.store_settings;
DROP POLICY IF EXISTS "Owner update settings" ON public.store_settings;
DROP POLICY IF EXISTS "Store admin manages settings" ON public.store_settings;
CREATE POLICY "Store admin manages settings" ON public.store_settings FOR ALL TO authenticated
  USING (public.is_store_admin()) WITH CHECK (public.is_store_admin());

-- orders (commandes et clients : les clients sont dérivés des commandes)
DROP POLICY IF EXISTS "Owner read orders" ON public.orders;
DROP POLICY IF EXISTS "Owner update orders" ON public.orders;
DROP POLICY IF EXISTS "Owner delete orders" ON public.orders;
DROP POLICY IF EXISTS "Store admin manages orders" ON public.orders;
CREATE POLICY "Store admin manages orders" ON public.orders FOR ALL TO authenticated
  USING (public.is_store_admin()) WITH CHECK (public.is_store_admin());

-- order_items
DROP POLICY IF EXISTS "Owner read order items" ON public.order_items;
DROP POLICY IF EXISTS "Owner update order items" ON public.order_items;
DROP POLICY IF EXISTS "Owner delete order items" ON public.order_items;
DROP POLICY IF EXISTS "Store admin manages order items" ON public.order_items;
CREATE POLICY "Store admin manages order items" ON public.order_items FOR ALL TO authenticated
  USING (public.is_store_admin()) WITH CHECK (public.is_store_admin());

-- Stockage des images produits (lecture publique conservée)
DROP POLICY IF EXISTS "Owner upload product images" ON storage.objects;
DROP POLICY IF EXISTS "Owner update product images" ON storage.objects;
DROP POLICY IF EXISTS "Owner delete product images" ON storage.objects;
DROP POLICY IF EXISTS "Store admin manages product images" ON storage.objects;
CREATE POLICY "Store admin manages product images" ON storage.objects FOR ALL TO authenticated
  USING (bucket_id = 'product-images' AND public.is_store_admin())
  WITH CHECK (bucket_id = 'product-images' AND public.is_store_admin());

COMMIT;

-- =====================================================================
-- VÉRIFICATIONS APRÈS APPLICATION (lecture seule)
--   select * from public.admin_roles;                       -- 1 ligne owner
--   select policyname, cmd from pg_policies where schemaname='public' order by tablename;
-- ROLLBACK (si besoin) : rétablir les politiques « Owner … » de
--   supabase/migration_chicstore.sql (section 4) et supprimer les « Store admin … ».
-- =====================================================================
