import { KanbanSquare, Mail, ReceiptText, Users, type LucideIcon } from "lucide-react";
import type { Category } from "@/content/integrations";

export const categoryIcons: Record<Category, LucideIcon> = { mail: Mail, crm: Users, finance: ReceiptText, projects: KanbanSquare };
