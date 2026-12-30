
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "graphql_public": {
          Tables: {
            [_ in never]: never
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "graphql":
{ Args: { "extensions"?: Json,"operationName"?: string,"query"?: string,"variables"?: Json }; Returns: Json
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        },"public": {
          Tables: {
            "contact_messages": {
                  Row: {
                    "contact": string,"created_at": string,"id": string,"is_read": boolean,"message": string,"name": string
                  }
                  ComputedFields: never
                  Insert: {
                    "contact": string,"created_at"?: string,"id"?: string,"is_read"?: boolean,"message": string,"name": string
                  }
                  Update: {
                    "contact"?: string,"created_at"?: string,"id"?: string,"is_read"?: boolean,"message"?: string,"name"?: string
                  }
                  Relationships: [
                    
                  ]
                },"faqs": {
                  Row: {
                    "answer": string,"created_at": string,"id": string,"published": boolean,"question": string,"sort_order": number,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "answer": string,"created_at"?: string,"id": string,"published"?: boolean,"question": string,"sort_order"?: number,"updated_at"?: string
                  }
                  Update: {
                    "answer"?: string,"created_at"?: string,"id"?: string,"published"?: boolean,"question"?: string,"sort_order"?: number,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"legal_pages": {
                  Row: {
                    "id": string,"notice": string,"sections": Json,"title": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "id": string,"notice"?: string,"sections"?: Json,"title": string,"updated_at"?: string
                  }
                  Update: {
                    "id"?: string,"notice"?: string,"sections"?: Json,"title"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"order_charges": {
                  Row: {
                    "amount": number,"concept": string,"created_at": string,"id": string,"order_id": string,"payment_link": string,"status": string
                  }
                  ComputedFields: never
                  Insert: {
                    "amount": number,"concept": string,"created_at"?: string,"id"?: string,"order_id": string,"payment_link"?: string,"status": string
                  }
                  Update: {
                    "amount"?: number,"concept"?: string,"created_at"?: string,"id"?: string,"order_id"?: string,"payment_link"?: string,"status"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "order_charges_order_id_fkey"
      columns: ["order_id"]
isOneToOne: false
      referencedRelation: "orders"
      referencedColumns: ["id"]
    }
                  ]
                },"orders": {
                  Row: {
                    "amount": number,"code": string,"created_at": string,"customer_email": string,"customer_name": string,"customer_phone": string,"id": string,"notes": string,"payment_id": string | null,"pet_name": string,"pet_species": string,"pickup_locality": string,"pickup_needed": boolean,"selection": Json | null,"service_id": string,"service_name": string,"status": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "amount": number,"code": string,"created_at"?: string,"customer_email": string,"customer_name": string,"customer_phone": string,"id"?: string,"notes"?: string,"payment_id"?: string | null,"pet_name": string,"pet_species": string,"pickup_locality"?: string,"pickup_needed"?: boolean,"selection"?: Json | null,"service_id": string,"service_name": string,"status": string,"updated_at"?: string
                  }
                  Update: {
                    "amount"?: number,"code"?: string,"created_at"?: string,"customer_email"?: string,"customer_name"?: string,"customer_phone"?: string,"id"?: string,"notes"?: string,"payment_id"?: string | null,"pet_name"?: string,"pet_species"?: string,"pickup_locality"?: string,"pickup_needed"?: boolean,"selection"?: Json | null,"service_id"?: string,"service_name"?: string,"status"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "orders_service_id_fkey"
      columns: ["service_id"]
isOneToOne: false
      referencedRelation: "services"
      referencedColumns: ["id"]
    }
                  ]
                },"services": {
                  Row: {
                    "active": boolean,"catalog": NonNullable<Json>,"coming_soon": boolean,"created_at": string,"description": NonNullable<Json>,"id": string,"image_alt": string,"image_url": string,"includes": NonNullable<Json>,"kind": string,"name": string,"position": number,"price": number,"purchasable": boolean,"slug": string,"summary": string,"updated_at": string
                  }
                  ComputedFields: never
                  Insert: {
                    "active"?: boolean,"catalog"?: NonNullable<Json>,"coming_soon"?: boolean,"created_at"?: string,"description"?: NonNullable<Json>,"id": string,"image_alt"?: string,"image_url"?: string,"includes"?: NonNullable<Json>,"kind"?: string,"name": string,"position"?: number,"price": number,"purchasable"?: boolean,"slug": string,"summary": string,"updated_at"?: string
                  }
                  Update: {
                    "active"?: boolean,"catalog"?: NonNullable<Json>,"coming_soon"?: boolean,"created_at"?: string,"description"?: NonNullable<Json>,"id"?: string,"image_alt"?: string,"image_url"?: string,"includes"?: NonNullable<Json>,"kind"?: string,"name"?: string,"position"?: number,"price"?: number,"purchasable"?: boolean,"slug"?: string,"summary"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"site_settings": {
                  Row: {
                    "email": string,"id": string,"phone_display": string,"site_photos": Json,"socials": Json,"updated_at": string,"whatsapp": string
                  }
                  ComputedFields: never
                  Insert: {
                    "email": string,"id"?: string,"phone_display": string,"site_photos"?: Json,"socials"?: Json,"updated_at"?: string,"whatsapp": string
                  }
                  Update: {
                    "email"?: string,"id"?: string,"phone_display"?: string,"site_photos"?: Json,"socials"?: Json,"updated_at"?: string,"whatsapp"?: string
                  }
                  Relationships: [
                    
                  ]
                },"staff_profiles": {
                  Row: {
                    "created_at": string,"display_name": string | null,"role": Database["public"]['Enums']["app_role"],"user_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"display_name"?: string | null,"role"?: Database["public"]['Enums']["app_role"],"user_id": string
                  }
                  Update: {
                    "created_at"?: string,"display_name"?: string | null,"role"?: Database["public"]['Enums']["app_role"],"user_id"?: string
                  }
                  Relationships: [
                    
                  ]
                },"tribute_photos": {
                  Row: {
                    "alt": string,"created_at": string,"id": string,"position": number,"storage_path": string,"tribute_id": string
                  }
                  ComputedFields: never
                  Insert: {
                    "alt"?: string,"created_at"?: string,"id"?: string,"position"?: number,"storage_path": string,"tribute_id": string
                  }
                  Update: {
                    "alt"?: string,"created_at"?: string,"id"?: string,"position"?: number,"storage_path"?: string,"tribute_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "tribute_photos_tribute_id_fkey"
      columns: ["tribute_id"]
isOneToOne: false
      referencedRelation: "tributes"
      referencedColumns: ["id"]
    }
                  ]
                },"tributes": {
                  Row: {
                    "created_at": string,"epitaph": string,"family": string,"featured": boolean,"id": string,"order_id": string | null,"pet_name": string,"published": boolean,"slug": string,"species": string,"story": NonNullable<Json>,"updated_at": string,"year_from": number | null,"year_to": number | null
                  }
                  ComputedFields: never
                  Insert: {
                    "created_at"?: string,"epitaph"?: string,"family"?: string,"featured"?: boolean,"id"?: string,"order_id"?: string | null,"pet_name": string,"published"?: boolean,"slug": string,"species": string,"story"?: NonNullable<Json>,"updated_at"?: string,"year_from"?: number | null,"year_to"?: number | null
                  }
                  Update: {
                    "created_at"?: string,"epitaph"?: string,"family"?: string,"featured"?: boolean,"id"?: string,"order_id"?: string | null,"pet_name"?: string,"published"?: boolean,"slug"?: string,"species"?: string,"story"?: NonNullable<Json>,"updated_at"?: string,"year_from"?: number | null,"year_to"?: number | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "tributes_order_id_fkey"
      columns: ["order_id"]
isOneToOne: false
      referencedRelation: "orders"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "complete_demo_payment":
{ Args: { "p_order_id": string,"p_payment_id": string }; Returns: undefined
                           },
"get_order_public":
{ Args: { "p_order_id": string }; Returns: Json
                           },
"is_admin":
{ Args: Record<PropertyKey, never>; Returns: boolean
                           },
"is_staff":
{ Args: Record<PropertyKey, never>; Returns: boolean
                           },
"next_order_code":
{ Args: Record<PropertyKey, never>; Returns: string
                           }
          }
          Enums: {
            "app_role": "admin"|"staff"
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "graphql_public": {
          Enums: {
            
          }
        },"public": {
          Enums: {
            "app_role": ["admin", "staff"]
          }
        }
} as const
