import AdminNavBar from "@/components/admin/AdminNavBar";

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminNavBar />
      <main>{children}</main>
    </div>
  );
}
