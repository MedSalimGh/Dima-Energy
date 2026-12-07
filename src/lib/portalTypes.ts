export interface PortalPackInfo {
  id: string;
  name: string;
  tag: string;
  monthly: number;
  annual: number;
  setup: number;
  battery_kwh: number;
  desc: string;
}

export interface PortalUser {
  id: number;
  role: 'client' | 'admin';
  email: string;
  full_name: string;
  business_name: string;
  business_type: string;
  city: string;
  phone_whatsapp: string;
  pack_id: string;
  billing_cycle: 'monthly' | 'annual';
  battery_kwh: number;
  battery_pct: number;
  grid_status: 'normal' | 'outage' | 'surge';
  surges_blocked: number;
  outages_bridged: number;
  ai_savings_dt: number;
  created_at: string;
}

export interface ClientMetrics {
  total_kw: number;
  vital_kw: number;
  non_vital_on_kw: number;
  autonomy_now_min: number;
  autonomy_vital_min: number;
  autonomy_gain_if_shed_min: number;
}

export interface EquipmentItem {
  id: number;
  user_id: number;
  name: string;
  category: string;
  power_kw: number;
  is_vital: number;
  is_on: number;
  created_at: string;
}

export interface ApprovalRequestItem {
  id: number;
  user_id: number;
  token: string;
  trigger_type: string;
  title: string;
  message: string;
  target_equipment_ids: number[];
  target_equipment_names: string[];
  estimated_saving_dt: number;
  estimated_autonomy_gain_min: number;
  status: 'pending' | 'approved' | 'rejected';
  approved_via?: string;
  created_at: string;
  resolved_at?: string;
}

export interface NotificationItem {
  id: number;
  user_id: number;
  business_name?: string;
  channel: 'email' | 'whatsapp';
  recipient: string;
  subject: string;
  body: string;
  action_url?: string | null;
  wa_link?: string | null;
  delivery_status: string;
  created_at: string;
}

export interface InvoiceItem {
  id: number;
  invoice_number: string;
  user_id: number;
  business_name?: string;
  email?: string;
  period_label: string;
  pack_name: string;
  amount_ht: number;
  tva_19: number;
  amount_ttc: number;
  outages_bridged: number;
  surges_blocked: number;
  ai_savings_dt: number;
  status: string;
  sent_channels: string;
  created_at: string;
}

export interface TraceLogItem {
  id: number;
  user_id: number | null;
  actor_email: string;
  actor_role: string;
  event_type: string;
  channel: string;
  summary: string;
  details_json: string;
  created_at: string;
}

export interface ClientDashboardPayload {
  user: PortalUser;
  metrics: ClientMetrics;
  equipments: EquipmentItem[];
  approvals: ApprovalRequestItem[];
  notifications: NotificationItem[];
  invoices: InvoiceItem[];
  traceability: TraceLogItem[];
}

export interface AdminClientRow extends PortalUser {
  mrr_dt: number;
  pack_label: string;
  equipment_count: number;
  metrics: ClientMetrics;
}

export interface AdminOverviewPayload {
  admin: PortalUser;
  kpis: {
    total_clients: number;
    mrr_dt: number;
    active_outages: number;
    total_surges_blocked: number;
    total_outages_bridged: number;
    pending_approvals: number;
  };
  clients: AdminClientRow[];
  pending_approvals: ApprovalRequestItem[];
  invoices: InvoiceItem[];
  notifications: NotificationItem[];
  traceability: TraceLogItem[];
}

