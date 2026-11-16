export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      audit_log: {
        Row: {
          action: string
          actor_user_id: string | null
          after: Json | null
          before: Json | null
          created_at: string
          entity: string
          entity_id: string | null
          id: string
          ip: string | null
        }
        Insert: {
          action: string
          actor_user_id?: string | null
          after?: Json | null
          before?: Json | null
          created_at?: string
          entity: string
          entity_id?: string | null
          id?: string
          ip?: string | null
        }
        Update: {
          action?: string
          actor_user_id?: string | null
          after?: Json | null
          before?: Json | null
          created_at?: string
          entity?: string
          entity_id?: string | null
          id?: string
          ip?: string | null
        }
        Relationships: []
      }
      club_settings: {
        Row: {
          bank_payment_note: string
          checkins_enabled: boolean
          created_at: string
          id: boolean
          membership_year_label: string
          payment_provider: string
          price_adult_pence: number
          price_family_pence: number
          price_junior_pence: number
          shop_closed_note: string | null
          shop_open: boolean
          show_unconfirmed: boolean
          site_status: string
          site_status_note: string | null
          updated_at: string | null
          webcam_note: string | null
          webcam_url: string | null
        }
        Insert: {
          bank_payment_note?: string
          checkins_enabled?: boolean
          created_at?: string
          id?: boolean
          membership_year_label?: string
          payment_provider?: string
          price_adult_pence?: number
          price_family_pence?: number
          price_junior_pence?: number
          shop_closed_note?: string | null
          shop_open?: boolean
          show_unconfirmed?: boolean
          site_status?: string
          site_status_note?: string | null
          updated_at?: string | null
          webcam_note?: string | null
          webcam_url?: string | null
        }
        Update: {
          bank_payment_note?: string
          checkins_enabled?: boolean
          created_at?: string
          id?: boolean
          membership_year_label?: string
          payment_provider?: string
          price_adult_pence?: number
          price_family_pence?: number
          price_junior_pence?: number
          shop_closed_note?: string | null
          shop_open?: boolean
          show_unconfirmed?: boolean
          site_status?: string
          site_status_note?: string | null
          updated_at?: string | null
          webcam_note?: string | null
          webcam_url?: string | null
        }
        Relationships: []
      }
      committee_roles: {
        Row: {
          contact_email: string | null
          created_at: string
          description: string | null
          holder_display_name: string | null
          holder_user_id: string | null
          id: string
          is_vacant: boolean | null
          photo_path: string | null
          role_title: string
          sort_order: number
          updated_at: string | null
        }
        Insert: {
          contact_email?: string | null
          created_at?: string
          description?: string | null
          holder_display_name?: string | null
          holder_user_id?: string | null
          id?: string
          is_vacant?: boolean | null
          photo_path?: string | null
          role_title: string
          sort_order?: number
          updated_at?: string | null
        }
        Update: {
          contact_email?: string | null
          created_at?: string
          description?: string | null
          holder_display_name?: string | null
          holder_user_id?: string | null
          id?: string
          is_vacant?: boolean | null
          photo_path?: string | null
          role_title?: string
          sort_order?: number
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "committee_roles_holder_user_id_fkey"
            columns: ["holder_user_id"]
            isOneToOne: false
            referencedRelation: "current_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "committee_roles_holder_user_id_fkey"
            columns: ["holder_user_id"]
            isOneToOne: false
            referencedRelation: "membership_history"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "committee_roles_holder_user_id_fkey"
            columns: ["holder_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      content_blocks: {
        Row: {
          body: Json
          created_at: string
          draft_body: Json | null
          help: string | null
          key: string
          location: string
          published_at: string | null
          sort_order: number
          title: string
          updated_at: string | null
          updated_by: string | null
        }
        Insert: {
          body?: Json
          created_at?: string
          draft_body?: Json | null
          help?: string | null
          key: string
          location: string
          published_at?: string | null
          sort_order?: number
          title: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Update: {
          body?: Json
          created_at?: string
          draft_body?: Json | null
          help?: string | null
          key?: string
          location?: string
          published_at?: string | null
          sort_order?: number
          title?: string
          updated_at?: string | null
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "content_blocks_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "current_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "content_blocks_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "membership_history"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "content_blocks_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      documents: {
        Row: {
          category: string
          created_at: string
          effective_from: string | null
          file_name: string
          id: string
          mime_type: string
          review_due: string | null
          size_bytes: number
          sort_order: number
          storage_path: string
          superseded_by: string | null
          title: string
          updated_at: string | null
          uploaded_by: string | null
          version_label: string | null
          visibility: Database["public"]["Enums"]["visibility"]
        }
        Insert: {
          category?: string
          created_at?: string
          effective_from?: string | null
          file_name: string
          id?: string
          mime_type: string
          review_due?: string | null
          size_bytes: number
          sort_order?: number
          storage_path: string
          superseded_by?: string | null
          title: string
          updated_at?: string | null
          uploaded_by?: string | null
          version_label?: string | null
          visibility?: Database["public"]["Enums"]["visibility"]
        }
        Update: {
          category?: string
          created_at?: string
          effective_from?: string | null
          file_name?: string
          id?: string
          mime_type?: string
          review_due?: string | null
          size_bytes?: number
          sort_order?: number
          storage_path?: string
          superseded_by?: string | null
          title?: string
          updated_at?: string | null
          uploaded_by?: string | null
          version_label?: string | null
          visibility?: Database["public"]["Enums"]["visibility"]
        }
        Relationships: [
          {
            foreignKeyName: "documents_superseded_by_fkey"
            columns: ["superseded_by"]
            isOneToOne: false
            referencedRelation: "documents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "current_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "membership_history"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "documents_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      email_campaigns: {
        Row: {
          body: Json | null
          created_at: string
          id: string
          preheader: string | null
          recipient_count: number | null
          resend_batch_ids: string[] | null
          scheduled_for: string | null
          segment_id: string | null
          segment_key: string | null
          segment_snapshot: Json | null
          sent_at: string | null
          sent_by: string | null
          status: Database["public"]["Enums"]["campaign_status"]
          subject: string
          updated_at: string | null
        }
        Insert: {
          body?: Json | null
          created_at?: string
          id?: string
          preheader?: string | null
          recipient_count?: number | null
          resend_batch_ids?: string[] | null
          scheduled_for?: string | null
          segment_id?: string | null
          segment_key?: string | null
          segment_snapshot?: Json | null
          sent_at?: string | null
          sent_by?: string | null
          status?: Database["public"]["Enums"]["campaign_status"]
          subject: string
          updated_at?: string | null
        }
        Update: {
          body?: Json | null
          created_at?: string
          id?: string
          preheader?: string | null
          recipient_count?: number | null
          resend_batch_ids?: string[] | null
          scheduled_for?: string | null
          segment_id?: string | null
          segment_key?: string | null
          segment_snapshot?: Json | null
          sent_at?: string | null
          sent_by?: string | null
          status?: Database["public"]["Enums"]["campaign_status"]
          subject?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_campaigns_segment_id_fkey"
            columns: ["segment_id"]
            isOneToOne: false
            referencedRelation: "segments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_campaigns_sent_by_fkey"
            columns: ["sent_by"]
            isOneToOne: false
            referencedRelation: "current_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "email_campaigns_sent_by_fkey"
            columns: ["sent_by"]
            isOneToOne: false
            referencedRelation: "membership_history"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "email_campaigns_sent_by_fkey"
            columns: ["sent_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      email_recipients: {
        Row: {
          campaign_id: string
          created_at: string
          email: string
          error: string | null
          id: string
          resend_id: string | null
          status: string
          user_id: string | null
        }
        Insert: {
          campaign_id: string
          created_at?: string
          email: string
          error?: string | null
          id?: string
          resend_id?: string | null
          status?: string
          user_id?: string | null
        }
        Update: {
          campaign_id?: string
          created_at?: string
          email?: string
          error?: string | null
          id?: string
          resend_id?: string | null
          status?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_recipients_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "email_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_recipients_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "current_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "email_recipients_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "membership_history"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "email_recipients_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      event_bookings: {
        Row: {
          agreed_terms_at: string | null
          booked_at: string
          cancelled_at: string | null
          checked_in_at: string | null
          created_at: string
          event_id: string
          guests: number
          id: string
          medical_flag: boolean | null
          needs_kit: boolean
          note: string | null
          status: Database["public"]["Enums"]["booking_status"]
          updated_at: string | null
          user_id: string
        }
        Insert: {
          agreed_terms_at?: string | null
          booked_at?: string
          cancelled_at?: string | null
          checked_in_at?: string | null
          created_at?: string
          event_id: string
          guests?: number
          id?: string
          medical_flag?: boolean | null
          needs_kit?: boolean
          note?: string | null
          status?: Database["public"]["Enums"]["booking_status"]
          updated_at?: string | null
          user_id: string
        }
        Update: {
          agreed_terms_at?: string | null
          booked_at?: string
          cancelled_at?: string | null
          checked_in_at?: string | null
          created_at?: string
          event_id?: string
          guests?: number
          id?: string
          medical_flag?: boolean | null
          needs_kit?: boolean
          note?: string | null
          status?: Database["public"]["Enums"]["booking_status"]
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_bookings_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_bookings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "current_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "event_bookings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "membership_history"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "event_bookings_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      event_media: {
        Row: {
          caption: string | null
          created_at: string
          embed_url: string | null
          event_id: string
          id: string
          kind: string
          sort_order: number
          storage_path: string | null
          uploaded_by: string | null
        }
        Insert: {
          caption?: string | null
          created_at?: string
          embed_url?: string | null
          event_id: string
          id?: string
          kind: string
          sort_order?: number
          storage_path?: string | null
          uploaded_by?: string | null
        }
        Update: {
          caption?: string | null
          created_at?: string
          embed_url?: string | null
          event_id?: string
          id?: string
          kind?: string
          sort_order?: number
          storage_path?: string | null
          uploaded_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "event_media_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "event_media_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "current_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "event_media_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "membership_history"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "event_media_uploaded_by_fkey"
            columns: ["uploaded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      events: {
        Row: {
          all_day: boolean
          allow_waitlist: boolean
          body: Json | null
          booking_closes_at: string | null
          booking_enabled: boolean
          booking_opens_at: string | null
          capacity: number | null
          category: string
          cost_note: string | null
          cost_pence: number
          cover_focus_x: number | null
          cover_focus_y: number | null
          cover_image_path: string | null
          cover_zoom: number | null
          created_at: string
          ends_at: string | null
          id: string
          kind: string
          location_address: string | null
          location_lat: number | null
          location_lng: number | null
          location_name: string | null
          members_only_booking: boolean
          on_site_note: string | null
          organiser_user_id: string | null
          recurrence_rule: string | null
          slug: string
          starts_at: string
          status: string
          summary: string | null
          title: string
          updated_at: string | null
          visibility: Database["public"]["Enums"]["visibility"]
          water_level_dependent: boolean
        }
        Insert: {
          all_day?: boolean
          allow_waitlist?: boolean
          body?: Json | null
          booking_closes_at?: string | null
          booking_enabled?: boolean
          booking_opens_at?: string | null
          capacity?: number | null
          category?: string
          cost_note?: string | null
          cost_pence?: number
          cover_focus_x?: number | null
          cover_focus_y?: number | null
          cover_image_path?: string | null
          cover_zoom?: number | null
          created_at?: string
          ends_at?: string | null
          id?: string
          kind?: string
          location_address?: string | null
          location_lat?: number | null
          location_lng?: number | null
          location_name?: string | null
          members_only_booking?: boolean
          on_site_note?: string | null
          organiser_user_id?: string | null
          recurrence_rule?: string | null
          slug: string
          starts_at: string
          status?: string
          summary?: string | null
          title: string
          updated_at?: string | null
          visibility?: Database["public"]["Enums"]["visibility"]
          water_level_dependent?: boolean
        }
        Update: {
          all_day?: boolean
          allow_waitlist?: boolean
          body?: Json | null
          booking_closes_at?: string | null
          booking_enabled?: boolean
          booking_opens_at?: string | null
          capacity?: number | null
          category?: string
          cost_note?: string | null
          cost_pence?: number
          cover_focus_x?: number | null
          cover_focus_y?: number | null
          cover_image_path?: string | null
          cover_zoom?: number | null
          created_at?: string
          ends_at?: string | null
          id?: string
          kind?: string
          location_address?: string | null
          location_lat?: number | null
          location_lng?: number | null
          location_name?: string | null
          members_only_booking?: boolean
          on_site_note?: string | null
          organiser_user_id?: string | null
          recurrence_rule?: string | null
          slug?: string
          starts_at?: string
          status?: string
          summary?: string | null
          title?: string
          updated_at?: string | null
          visibility?: Database["public"]["Enums"]["visibility"]
          water_level_dependent?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "events_organiser_user_id_fkey"
            columns: ["organiser_user_id"]
            isOneToOne: false
            referencedRelation: "current_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "events_organiser_user_id_fkey"
            columns: ["organiser_user_id"]
            isOneToOne: false
            referencedRelation: "membership_history"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "events_organiser_user_id_fkey"
            columns: ["organiser_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      faqs: {
        Row: {
          answer: string
          created_at: string
          id: string
          is_published: boolean
          question: string
          sort_order: number
          updated_at: string | null
        }
        Insert: {
          answer: string
          created_at?: string
          id?: string
          is_published?: boolean
          question: string
          sort_order?: number
          updated_at?: string | null
        }
        Update: {
          answer?: string
          created_at?: string
          id?: string
          is_published?: boolean
          question?: string
          sort_order?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      import_batches: {
        Row: {
          created_at: string
          file_name: string | null
          id: string
          imported_count: number
          log: Json | null
          row_count: number
          run_by: string | null
          skipped_count: number
          source: string
        }
        Insert: {
          created_at?: string
          file_name?: string | null
          id?: string
          imported_count?: number
          log?: Json | null
          row_count?: number
          run_by?: string | null
          skipped_count?: number
          source: string
        }
        Update: {
          created_at?: string
          file_name?: string | null
          id?: string
          imported_count?: number
          log?: Json | null
          row_count?: number
          run_by?: string | null
          skipped_count?: number
          source?: string
        }
        Relationships: [
          {
            foreignKeyName: "import_batches_run_by_fkey"
            columns: ["run_by"]
            isOneToOne: false
            referencedRelation: "current_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "import_batches_run_by_fkey"
            columns: ["run_by"]
            isOneToOne: false
            referencedRelation: "membership_history"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "import_batches_run_by_fkey"
            columns: ["run_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      meeting_minutes: {
        Row: {
          attachment_name: string | null
          attachment_path: string | null
          body: Json
          created_at: string
          created_by: string | null
          id: string
          meeting_date: string
          published_at: string | null
          status: string
          title: string
          updated_at: string | null
        }
        Insert: {
          attachment_name?: string | null
          attachment_path?: string | null
          body?: Json
          created_at?: string
          created_by?: string | null
          id?: string
          meeting_date: string
          published_at?: string | null
          status?: string
          title: string
          updated_at?: string | null
        }
        Update: {
          attachment_name?: string | null
          attachment_path?: string | null
          body?: Json
          created_at?: string
          created_by?: string | null
          id?: string
          meeting_date?: string
          published_at?: string | null
          status?: string
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "meeting_minutes_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "current_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "meeting_minutes_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "membership_history"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "meeting_minutes_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      member_checkins: {
        Row: {
          created_at: string
          ends_at: string
          id: string
          note: string | null
          starts_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          ends_at: string
          id?: string
          note?: string | null
          starts_at: string
          user_id: string
        }
        Update: {
          created_at?: string
          ends_at?: string
          id?: string
          note?: string | null
          starts_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "member_checkins_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "current_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "member_checkins_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "membership_history"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "member_checkins_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      membership_members: {
        Row: {
          created_at: string
          date_of_birth: string | null
          display_name: string
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          id: string
          is_junior: boolean
          membership_id: string
          turned18_notified_at: string | null
          user_id: string | null
        }
        Insert: {
          created_at?: string
          date_of_birth?: string | null
          display_name: string
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          id?: string
          is_junior?: boolean
          membership_id: string
          turned18_notified_at?: string | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          date_of_birth?: string | null
          display_name?: string
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          id?: string
          is_junior?: boolean
          membership_id?: string
          turned18_notified_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "membership_members_membership_id_fkey"
            columns: ["membership_id"]
            isOneToOne: false
            referencedRelation: "current_members"
            referencedColumns: ["membership_id"]
          },
          {
            foreignKeyName: "membership_members_membership_id_fkey"
            columns: ["membership_id"]
            isOneToOne: false
            referencedRelation: "memberships"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "membership_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "current_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "membership_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "membership_history"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "membership_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      membership_periods: {
        Row: {
          created_at: string
          ends_on: string
          id: string
          is_current: boolean
          label: string
          starts_on: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string
          ends_on: string
          id?: string
          is_current?: boolean
          label: string
          starts_on: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          ends_on?: string
          id?: string
          is_current?: boolean
          label?: string
          starts_on?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      membership_types: {
        Row: {
          covers_family: boolean
          created_at: string
          description: string | null
          duration_months: number | null
          id: string
          is_active: boolean
          legacy_tier: Database["public"]["Enums"]["membership_tier"]
          name: string
          price_pence: number
          slug: string
          sort_order: number
          updated_at: string | null
        }
        Insert: {
          covers_family?: boolean
          created_at?: string
          description?: string | null
          duration_months?: number | null
          id?: string
          is_active?: boolean
          legacy_tier?: Database["public"]["Enums"]["membership_tier"]
          name: string
          price_pence: number
          slug: string
          sort_order?: number
          updated_at?: string | null
        }
        Update: {
          covers_family?: boolean
          created_at?: string
          description?: string | null
          duration_months?: number | null
          id?: string
          is_active?: boolean
          legacy_tier?: Database["public"]["Enums"]["membership_tier"]
          name?: string
          price_pence?: number
          slug?: string
          sort_order?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      memberships: {
        Row: {
          amount_pence: number
          created_at: string
          ends_on: string | null
          id: string
          membership_type_id: string | null
          notes: string | null
          paid_at: string | null
          paypal_capture_id: string | null
          paypal_order_id: string | null
          period_id: string
          primary_user_id: string
          recorded_by: string | null
          source: Database["public"]["Enums"]["payment_source"]
          status: Database["public"]["Enums"]["membership_status"]
          tier: Database["public"]["Enums"]["membership_tier"]
          updated_at: string | null
        }
        Insert: {
          amount_pence: number
          created_at?: string
          ends_on?: string | null
          id?: string
          membership_type_id?: string | null
          notes?: string | null
          paid_at?: string | null
          paypal_capture_id?: string | null
          paypal_order_id?: string | null
          period_id: string
          primary_user_id: string
          recorded_by?: string | null
          source: Database["public"]["Enums"]["payment_source"]
          status?: Database["public"]["Enums"]["membership_status"]
          tier: Database["public"]["Enums"]["membership_tier"]
          updated_at?: string | null
        }
        Update: {
          amount_pence?: number
          created_at?: string
          ends_on?: string | null
          id?: string
          membership_type_id?: string | null
          notes?: string | null
          paid_at?: string | null
          paypal_capture_id?: string | null
          paypal_order_id?: string | null
          period_id?: string
          primary_user_id?: string
          recorded_by?: string | null
          source?: Database["public"]["Enums"]["payment_source"]
          status?: Database["public"]["Enums"]["membership_status"]
          tier?: Database["public"]["Enums"]["membership_tier"]
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "memberships_membership_type_id_fkey"
            columns: ["membership_type_id"]
            isOneToOne: false
            referencedRelation: "membership_types"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "memberships_period_id_fkey"
            columns: ["period_id"]
            isOneToOne: false
            referencedRelation: "membership_history"
            referencedColumns: ["period_id"]
          },
          {
            foreignKeyName: "memberships_period_id_fkey"
            columns: ["period_id"]
            isOneToOne: false
            referencedRelation: "membership_periods"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "memberships_primary_user_id_fkey"
            columns: ["primary_user_id"]
            isOneToOne: false
            referencedRelation: "current_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "memberships_primary_user_id_fkey"
            columns: ["primary_user_id"]
            isOneToOne: false
            referencedRelation: "membership_history"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "memberships_primary_user_id_fkey"
            columns: ["primary_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "memberships_recorded_by_fkey"
            columns: ["recorded_by"]
            isOneToOne: false
            referencedRelation: "current_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "memberships_recorded_by_fkey"
            columns: ["recorded_by"]
            isOneToOne: false
            referencedRelation: "membership_history"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "memberships_recorded_by_fkey"
            columns: ["recorded_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      merch_order_items: {
        Row: {
          created_at: string
          id: string
          order_id: string
          product_id: string
          product_name: string
          quantity: number
          size: string | null
          unit_price_pence: number
        }
        Insert: {
          created_at?: string
          id?: string
          order_id: string
          product_id: string
          product_name: string
          quantity: number
          size?: string | null
          unit_price_pence: number
        }
        Update: {
          created_at?: string
          id?: string
          order_id?: string
          product_id?: string
          product_name?: string
          quantity?: number
          size?: string | null
          unit_price_pence?: number
        }
        Relationships: [
          {
            foreignKeyName: "merch_order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "merch_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "merch_order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "merch_products"
            referencedColumns: ["id"]
          },
        ]
      }
      merch_orders: {
        Row: {
          capture_ref: string | null
          committee_note: string | null
          created_at: string
          fulfilled_at: string | null
          fulfilled_by: string | null
          id: string
          member_note: string | null
          order_ref: string | null
          paid_at: string | null
          source: Database["public"]["Enums"]["payment_source"] | null
          status: string
          total_pence: number
          updated_at: string | null
          user_id: string
        }
        Insert: {
          capture_ref?: string | null
          committee_note?: string | null
          created_at?: string
          fulfilled_at?: string | null
          fulfilled_by?: string | null
          id?: string
          member_note?: string | null
          order_ref?: string | null
          paid_at?: string | null
          source?: Database["public"]["Enums"]["payment_source"] | null
          status?: string
          total_pence?: number
          updated_at?: string | null
          user_id: string
        }
        Update: {
          capture_ref?: string | null
          committee_note?: string | null
          created_at?: string
          fulfilled_at?: string | null
          fulfilled_by?: string | null
          id?: string
          member_note?: string | null
          order_ref?: string | null
          paid_at?: string | null
          source?: Database["public"]["Enums"]["payment_source"] | null
          status?: string
          total_pence?: number
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "merch_orders_fulfilled_by_fkey"
            columns: ["fulfilled_by"]
            isOneToOne: false
            referencedRelation: "current_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "merch_orders_fulfilled_by_fkey"
            columns: ["fulfilled_by"]
            isOneToOne: false
            referencedRelation: "membership_history"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "merch_orders_fulfilled_by_fkey"
            columns: ["fulfilled_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "merch_orders_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "current_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "merch_orders_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "membership_history"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "merch_orders_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      merch_products: {
        Row: {
          created_at: string
          description: string | null
          id: string
          image_path: string | null
          is_active: boolean
          name: string
          price_pence: number
          sizes: string[]
          slug: string
          sort_order: number
          stock_note: string | null
          updated_at: string | null
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          image_path?: string | null
          is_active?: boolean
          name: string
          price_pence: number
          sizes?: string[]
          slug: string
          sort_order?: number
          stock_note?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          image_path?: string | null
          is_active?: boolean
          name?: string
          price_pence?: number
          sizes?: string[]
          slug?: string
          sort_order?: number
          stock_note?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      notices: {
        Row: {
          body: string
          created_at: string
          created_by: string | null
          expires_at: string | null
          id: string
          pinned: boolean
          title: string
          updated_at: string | null
          visibility: Database["public"]["Enums"]["visibility"]
        }
        Insert: {
          body: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          pinned?: boolean
          title: string
          updated_at?: string | null
          visibility?: Database["public"]["Enums"]["visibility"]
        }
        Update: {
          body?: string
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          pinned?: boolean
          title?: string
          updated_at?: string | null
          visibility?: Database["public"]["Enums"]["visibility"]
        }
        Relationships: [
          {
            foreignKeyName: "notices_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "current_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "notices_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "membership_history"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "notices_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      paddle_places: {
        Row: {
          category: string
          created_at: string
          description: string
          id: string
          is_published: boolean
          links: Json
          name: string
          photo_path: string | null
          sort_order: number
          updated_at: string | null
        }
        Insert: {
          category: string
          created_at?: string
          description?: string
          id?: string
          is_published?: boolean
          links?: Json
          name: string
          photo_path?: string | null
          sort_order?: number
          updated_at?: string | null
        }
        Update: {
          category?: string
          created_at?: string
          description?: string
          id?: string
          is_published?: boolean
          links?: Json
          name?: string
          photo_path?: string | null
          sort_order?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      pages: {
        Row: {
          author_user_id: string | null
          body: Json | null
          created_at: string
          excerpt: string | null
          hero_image_path: string | null
          id: string
          nav_order: number
          nav_parent: string | null
          published_at: string | null
          seo_description: string | null
          seo_title: string | null
          show_in_nav: boolean
          slug: string
          status: string
          title: string
          updated_at: string | null
          visibility: Database["public"]["Enums"]["visibility"]
        }
        Insert: {
          author_user_id?: string | null
          body?: Json | null
          created_at?: string
          excerpt?: string | null
          hero_image_path?: string | null
          id?: string
          nav_order?: number
          nav_parent?: string | null
          published_at?: string | null
          seo_description?: string | null
          seo_title?: string | null
          show_in_nav?: boolean
          slug: string
          status?: string
          title: string
          updated_at?: string | null
          visibility?: Database["public"]["Enums"]["visibility"]
        }
        Update: {
          author_user_id?: string | null
          body?: Json | null
          created_at?: string
          excerpt?: string | null
          hero_image_path?: string | null
          id?: string
          nav_order?: number
          nav_parent?: string | null
          published_at?: string | null
          seo_description?: string | null
          seo_title?: string | null
          show_in_nav?: boolean
          slug?: string
          status?: string
          title?: string
          updated_at?: string | null
          visibility?: Database["public"]["Enums"]["visibility"]
        }
        Relationships: [
          {
            foreignKeyName: "pages_author_user_id_fkey"
            columns: ["author_user_id"]
            isOneToOne: false
            referencedRelation: "current_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "pages_author_user_id_fkey"
            columns: ["author_user_id"]
            isOneToOne: false
            referencedRelation: "membership_history"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "pages_author_user_id_fkey"
            columns: ["author_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      posts: {
        Row: {
          author_user_id: string | null
          body: Json | null
          category: string | null
          cover_image_path: string | null
          created_at: string
          excerpt: string | null
          id: string
          published_at: string | null
          seo_description: string | null
          seo_title: string | null
          slug: string
          status: string
          title: string
          updated_at: string | null
          visibility: Database["public"]["Enums"]["visibility"]
        }
        Insert: {
          author_user_id?: string | null
          body?: Json | null
          category?: string | null
          cover_image_path?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          published_at?: string | null
          seo_description?: string | null
          seo_title?: string | null
          slug: string
          status?: string
          title: string
          updated_at?: string | null
          visibility?: Database["public"]["Enums"]["visibility"]
        }
        Update: {
          author_user_id?: string | null
          body?: Json | null
          category?: string | null
          cover_image_path?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          published_at?: string | null
          seo_description?: string | null
          seo_title?: string | null
          slug?: string
          status?: string
          title?: string
          updated_at?: string | null
          visibility?: Database["public"]["Enums"]["visibility"]
        }
        Relationships: [
          {
            foreignKeyName: "posts_author_user_id_fkey"
            columns: ["author_user_id"]
            isOneToOne: false
            referencedRelation: "current_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "posts_author_user_id_fkey"
            columns: ["author_user_id"]
            isOneToOne: false
            referencedRelation: "membership_history"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "posts_author_user_id_fkey"
            columns: ["author_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
      profiles: {
        Row: {
          address_line1: string | null
          address_line2: string | null
          avatar_path: string | null
          bc_membership_number: string | null
          car_registration: string | null
          created_at: string
          date_of_birth: string | null
          deactivated_at: string | null
          email: string
          email_opt_in: boolean
          emergency_contact_name: string | null
          emergency_contact_phone: string | null
          first_name: string
          guardian_name: string | null
          guardian_phone: string | null
          last_name: string
          legacy_arm_user_id: number | null
          medical_notes: string | null
          notes_internal: string | null
          phone: string | null
          postcode: string | null
          role: Database["public"]["Enums"]["app_role"]
          town: string | null
          unsubscribe_token: string
          updated_at: string | null
          user_id: string
        }
        Insert: {
          address_line1?: string | null
          address_line2?: string | null
          avatar_path?: string | null
          bc_membership_number?: string | null
          car_registration?: string | null
          created_at?: string
          date_of_birth?: string | null
          deactivated_at?: string | null
          email: string
          email_opt_in?: boolean
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          first_name?: string
          guardian_name?: string | null
          guardian_phone?: string | null
          last_name?: string
          legacy_arm_user_id?: number | null
          medical_notes?: string | null
          notes_internal?: string | null
          phone?: string | null
          postcode?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          town?: string | null
          unsubscribe_token?: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          address_line1?: string | null
          address_line2?: string | null
          avatar_path?: string | null
          bc_membership_number?: string | null
          car_registration?: string | null
          created_at?: string
          date_of_birth?: string | null
          deactivated_at?: string | null
          email?: string
          email_opt_in?: boolean
          emergency_contact_name?: string | null
          emergency_contact_phone?: string | null
          first_name?: string
          guardian_name?: string | null
          guardian_phone?: string | null
          last_name?: string
          legacy_arm_user_id?: number | null
          medical_notes?: string | null
          notes_internal?: string | null
          phone?: string | null
          postcode?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          town?: string | null
          unsubscribe_token?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      river_level_bands: {
        Row: {
          created_at: string
          description: string | null
          id: string
          label: string
          max_cm: number | null
          min_cm: number | null
          sort_order: number
          updated_at: string | null
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          label: string
          max_cm?: number | null
          min_cm?: number | null
          sort_order?: number
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          label?: string
          max_cm?: number | null
          min_cm?: number | null
          sort_order?: number
          updated_at?: string | null
        }
        Relationships: []
      }
      segments: {
        Row: {
          created_at: string
          created_by: string | null
          definition: Json
          id: string
          is_system: boolean
          name: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          definition: Json
          id?: string
          is_system?: boolean
          name: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          definition?: Json
          id?: string
          is_system?: boolean
          name?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "segments_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "current_members"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "segments_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "membership_history"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "segments_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
        ]
      }
    }
    Views: {
      current_members: {
        Row: {
          email: string | null
          first_name: string | null
          is_junior: boolean | null
          last_name: string | null
          membership_id: string | null
          paid_at: string | null
          period: string | null
          role: Database["public"]["Enums"]["app_role"] | null
          source: Database["public"]["Enums"]["payment_source"] | null
          status: Database["public"]["Enums"]["membership_status"] | null
          tier: Database["public"]["Enums"]["membership_tier"] | null
          user_id: string | null
        }
        Relationships: []
      }
      membership_history: {
        Row: {
          email: string | null
          first_name: string | null
          is_junior: boolean | null
          last_name: string | null
          paid_at: string | null
          period: string | null
          period_id: string | null
          source: Database["public"]["Enums"]["payment_source"] | null
          status: string | null
          tier: Database["public"]["Enums"]["membership_tier"] | null
          user_id: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      abandon_merch_payment: {
        Args: { p_order_ref: string }
        Returns: undefined
      }
      abandon_online_payment: {
        Args: { p_order_ref: string }
        Returns: undefined
      }
      add_family_member: {
        Args: {
          p_dob?: string
          p_emergency_name?: string
          p_emergency_phone?: string
          p_membership_id: string
          p_name: string
        }
        Returns: string
      }
      admin_create_membership: {
        Args: {
          p_activate?: boolean
          p_amount_pence?: number
          p_family?: Json
          p_note?: string
          p_period_id: string
          p_source: Database["public"]["Enums"]["payment_source"]
          p_tier: Database["public"]["Enums"]["membership_tier"]
          p_user_id: string
        }
        Returns: string
      }
      admin_create_membership_type: {
        Args: {
          p_activate?: boolean
          p_amount_pence?: number
          p_family?: Json
          p_note?: string
          p_period_id?: string
          p_source: Database["public"]["Enums"]["payment_source"]
          p_type_id: string
          p_user_id: string
        }
        Returns: string
      }
      admin_extend_membership: {
        Args: { p_membership_id: string; p_note?: string }
        Returns: string
      }
      audit: {
        Args: {
          p_action: string
          p_after?: Json
          p_before?: Json
          p_entity: string
          p_entity_id?: string
          p_ip?: string
        }
        Returns: undefined
      }
      begin_merch_payment: {
        Args: { p_order_id: string; p_order_ref: string }
        Returns: undefined
      }
      begin_online_payment: {
        Args: { p_membership_id: string; p_order_ref: string }
        Returns: undefined
      }
      book_event: {
        Args: {
          p_agree?: boolean
          p_event_id: string
          p_medical_flag?: boolean
          p_needs_kit?: boolean
        }
        Returns: Database["public"]["Enums"]["booking_status"]
      }
      cancel_booking: { Args: { p_booking_id: string }; Returns: Json }
      complete_merch_payment: {
        Args: { p_capture_ref: string; p_order_ref: string }
        Returns: string
      }
      complete_online_payment: {
        Args: { p_capture_ref: string; p_order_ref: string }
        Returns: string
      }
      email_segment_recipients: {
        Args: { p_segment: string }
        Returns: {
          email: string
          first_name: string
          user_id: string
        }[]
      }
      event_attendance: {
        Args: { p_event_id: string }
        Returns: {
          capacity: number
          confirmed: number
          waitlist: number
        }[]
      }
      flag_junior_18: {
        Args: never
        Returns: {
          display_name: string
          member_id: string
          membership_id: string
        }[]
      }
      has_role: {
        Args: { min: Database["public"]["Enums"]["app_role"]; uid: string }
        Returns: boolean
      }
      is_current_member: { Args: { uid: string }; Returns: boolean }
      is_junior: { Args: { dob: string }; Returns: boolean }
      is_membership_payer: {
        Args: { mid: string; uid: string }
        Returns: boolean
      }
      membership_covers: {
        Args: { mid: string; uid: string }
        Returns: boolean
      }
      merch_add_to_basket: {
        Args: { p_product_id: string; p_quantity?: number; p_size?: string }
        Returns: string
      }
      merch_my_basket: { Args: never; Returns: string }
      merch_order_is_mine: {
        Args: { p_order_id: string; p_uid: string }
        Returns: boolean
      }
      merch_recalculate_total: { Args: { p_order_id: string }; Returns: number }
      merch_record_manual_payment: {
        Args: {
          p_note?: string
          p_order_id: string
          p_source: Database["public"]["Enums"]["payment_source"]
        }
        Returns: string
      }
      merch_set_item_quantity: {
        Args: { p_item_id: string; p_quantity: number }
        Returns: number
      }
      merch_set_order_status: {
        Args: { p_note?: string; p_order_id: string; p_status: string }
        Returns: string
      }
      post_checkin: {
        Args: { p_ends_at: string; p_note?: string; p_starts_at: string }
        Returns: string
      }
      purge_expired_checkins: { Args: never; Returns: number }
      request_membership: {
        Args: {
          p_family?: Json
          p_period_id?: string
          p_tier: Database["public"]["Enums"]["membership_tier"]
        }
        Returns: string
      }
      request_membership_type: {
        Args: { p_family?: Json; p_period_id?: string; p_type_id: string }
        Returns: string
      }
      run_expiry_sweep: { Args: never; Returns: Json }
      set_user_role: {
        Args: {
          new_role: Database["public"]["Enums"]["app_role"]
          target: string
        }
        Returns: undefined
      }
      unsubscribe_by_token: { Args: { p_token: string }; Returns: Json }
    }
    Enums: {
      app_role: "registered" | "member" | "committee" | "admin"
      booking_status:
        | "booked"
        | "waitlist"
        | "cancelled"
        | "attended"
        | "no_show"
      campaign_status: "draft" | "sending" | "sent" | "failed"
      membership_status:
        | "pending"
        | "active"
        | "expired"
        | "cancelled"
        | "refunded"
      membership_tier: "adult" | "junior" | "family"
      payment_source:
        | "paypal"
        | "manual_bank"
        | "manual_cash"
        | "imported"
        | "complimentary"
      visibility: "public" | "members" | "committee"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["registered", "member", "committee", "admin"],
      booking_status: [
        "booked",
        "waitlist",
        "cancelled",
        "attended",
        "no_show",
      ],
      campaign_status: ["draft", "sending", "sent", "failed"],
      membership_status: [
        "pending",
        "active",
        "expired",
        "cancelled",
        "refunded",
      ],
      membership_tier: ["adult", "junior", "family"],
      payment_source: [
        "paypal",
        "manual_bank",
        "manual_cash",
        "imported",
        "complimentary",
      ],
      visibility: ["public", "members", "committee"],
    },
  },
} as const
