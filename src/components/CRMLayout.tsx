import { Link, useLocation, Outlet } from "react-router-dom";
import { LayoutDashboard, MessageSquare, Users, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";

const menuItems = [
  { icon: LayoutDashboard, label: "نظرة عامة", path: "/crm" },
  { icon: MessageSquare, label: "الرسائل", path: "/crm/messages" },
  { icon: Users, label: "المستخدمين", path: "/crm/users" },
  { icon: Calendar, label: "الحجوزات", path: "/crm/bookings" },
];

export default function CRMLayout() {
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="w-64 border-l bg-card">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-foreground">CRM</h2>
        </div>
        <nav className="space-y-1 px-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
      
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
