-- Phase 10: Security Hardening - Additional RLS Policies

-- ============================================================
-- PAYMENTS: Users can only read their own payments (via orders).
-- No user should ever INSERT/UPDATE/DELETE payments directly.
-- Only service_role (server-side code) can mutate payments.
-- ============================================================

DROP POLICY IF EXISTS "Users can view their own payments" ON payments;
CREATE POLICY "Users can view their own payments"
  ON payments FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM orders
      WHERE orders.id = payments.order_id
        AND orders.user_id = auth.uid()
    )
  );

-- Deny all direct writes from anon/authenticated roles
-- (mutations go through server-side service role only)
DROP POLICY IF EXISTS "No direct payment writes" ON payments;
-- Note: With RLS enabled and no INSERT policy for 'authenticated', inserts are denied by default.

-- ============================================================
-- ENTITLEMENTS: Users can only SELECT their own entitlements.
-- No user should ever INSERT/UPDATE/DELETE entitlements directly.
-- ============================================================

DROP POLICY IF EXISTS "Users can view own entitlements" ON entitlements;
CREATE POLICY "Users can view own entitlements"
  ON entitlements FOR SELECT
  USING (user_id = auth.uid());

-- Admins can view all entitlements
DROP POLICY IF EXISTS "Admins can view all entitlements" ON entitlements;
CREATE POLICY "Admins can view all entitlements"
  ON entitlements FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      JOIN roles r ON r.id = ur.role_id
      WHERE ur.user_id = auth.uid() AND r.name = 'ADMIN'
    )
  );

-- ============================================================
-- AUDIT LOGS: Users can INSERT (for their own actions).
-- Only admins can SELECT audit logs.
-- Nobody (except service role) can UPDATE or DELETE.
-- ============================================================

DROP POLICY IF EXISTS "Users can insert own audit logs" ON audit_logs;
CREATE POLICY "Users can insert own audit logs"
  ON audit_logs FOR INSERT
  WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS "Admins can view audit logs" ON audit_logs;
CREATE POLICY "Admins can view audit logs"
  ON audit_logs FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      JOIN roles r ON r.id = ur.role_id
      WHERE ur.user_id = auth.uid() AND r.name = 'ADMIN'
    )
  );

-- ============================================================
-- DEVICES: Users can only see their own device records.
-- ============================================================

DROP POLICY IF EXISTS "Users can manage own devices" ON devices;
CREATE POLICY "Users can manage own devices"
  ON devices FOR ALL
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

DROP POLICY IF EXISTS "Admins can view all devices" ON devices;
CREATE POLICY "Admins can view all devices"
  ON devices FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM user_roles ur
      JOIN roles r ON r.id = ur.role_id
      WHERE ur.user_id = auth.uid() AND r.name = 'ADMIN'
    )
  );

-- ============================================================
-- ORDERS: Ensure users cannot update order status themselves.
-- ============================================================

DROP POLICY IF EXISTS "Users can view own orders" ON orders;
CREATE POLICY "Users can view own orders"
  ON orders FOR SELECT
  USING (user_id = auth.uid());

DROP POLICY IF EXISTS "Users can create own orders" ON orders;
CREATE POLICY "Users can create own orders"
  ON orders FOR INSERT
  WITH CHECK (user_id = auth.uid());

-- No UPDATE policy for authenticated role: status changes must go through service role.
