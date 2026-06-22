interface WidgetSessionCreate {
  business_id: string;
  session_id: string;
  widget_id: string;
  client_id?: string;
  ip_address?: string;
  user_agent?: string;
  page_url?: string;
  referrer?: string;
  timezone?: string;
  language?: string;
  screen_resolution?: string;
}

interface WidgetSession extends WidgetSessionCreate {
  id: string;
  created_at: string;
  updated_at?: string;
}

type WidgetSessionUpdate = Partial<WidgetSessionCreate>;
