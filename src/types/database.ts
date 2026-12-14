export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: { id: string; display_name: string | null; avatar_url: string | null; locale: string; created_at: string; updated_at: string };
        Insert: { id: string; display_name?: string | null; avatar_url?: string | null; locale?: string; created_at?: string; updated_at?: string };
        Update: { display_name?: string | null; avatar_url?: string | null; locale?: string; updated_at?: string };
        Relationships: [];
      };
      workspaces: {
        Row: { id: string; owner_id: string; name: string; created_at: string; updated_at: string };
        Insert: { id?: string; owner_id: string; name: string; created_at?: string; updated_at?: string };
        Update: { name?: string; updated_at?: string };
        Relationships: [];
      };
      workspace_members: {
        Row: { workspace_id: string; user_id: string; role: "owner" | "admin" | "member"; joined_at: string };
        Insert: { workspace_id: string; user_id: string; role?: "owner" | "admin" | "member"; joined_at?: string };
        Update: { role?: "owner" | "admin" | "member" };
        Relationships: [];
      };
      projects: {
        Row: { id: string; workspace_id: string; owner_id: string; name: string; description: string | null; created_at: string; updated_at: string };
        Insert: { id?: string; workspace_id: string; owner_id: string; name: string; description?: string | null; created_at?: string; updated_at?: string };
        Update: { name?: string; description?: string | null; updated_at?: string };
        Relationships: [];
      };
      files: {
        Row: { id: string; workspace_id: string; project_id: string | null; owner_id: string; storage_path: string; created_at: string };
        Insert: { id?: string; workspace_id: string; project_id?: string | null; owner_id: string; storage_path: string; created_at?: string };
        Update: { project_id?: string | null; storage_path?: string };
        Relationships: [];
      };
      audit_logs: {
        Row: { id: string; actor_id: string | null; action: string; resource_type: string; resource_id: string | null; metadata: Json; created_at: string };
        Insert: { id?: string; actor_id?: string | null; action: string; resource_type: string; resource_id?: string | null; metadata?: Json; created_at?: string };
        Update: never;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
