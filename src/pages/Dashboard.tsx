import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import {
  TrendingUp,
  ClipboardList,
  CalendarDays,
  Plus,
  Search,
  Pencil,
  Trash2,
  Eye,
} from "lucide-react";

// ─────────────────────────────
// Types
// ─────────────────────────────
interface Test {
  id: string;
  name: string;
  subject: string;
  status: string;
  created_at: string;
}

// ─────────────────────────────
// Sidebar
// ─────────────────────────────
const Sidebar = ({ active }: { active: string }) => {
  const links = [
    { label: "Dashboard", href: "/dashboard", icon: <TrendingUp size={18} /> },
    { label: "Test Creation", href: "/test-creation", icon: <ClipboardList size={18} /> },
    { label: "Test Tracking", href: "/test-tracking", icon: <CalendarDays size={18} /> },
  ];

  return (
    <aside className="w-[230px] h-screen bg-white border-r flex flex-col shrink-0">
     <div className="px-5 py-5 border-b border-gray-200 h-[60px] flex items-center">
        <img src="/company.jpg" className="h-10" />
      </div>

      <nav className="flex flex-col p-3 gap-1">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            className={[
              "flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition",
              active === l.label
                ? "bg-blue-50 text-blue-600 font-medium"
                : "text-gray-500 hover:bg-gray-50",
            ].join(" ")}
          >
            {l.icon}
            {l.label}
          </a>
        ))}
      </nav>
    </aside>
  );
};

// ─────────────────────────────
// Topbar
// ─────────────────────────────
const Topbar = () => (
  <div className="h-[60px] bg-white border-b border-gray-200 flex items-center px-6">
    <h1 className="font-semibold text-gray-700">Dashboard</h1>
  </div>
);

// ─────────────────────────────
// Stat Card
// ─────────────────────────────
const StatCard = ({ title, value }: any) => (
  <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
    <p className="text-gray-500 text-xs uppercase tracking-wide">{title}</p>
    <p className="text-2xl font-semibold mt-2 text-gray-800">{value}</p>
  </div>
);

// ─────────────────────────────
// Status Badge Helper
// ─────────────────────────────
const getStatusStyle = (status: string) => {
  switch (status?.toLowerCase()) {
    case "live":
      return "bg-green-100 text-green-700";
    case "draft":
      return "bg-yellow-100 text-yellow-700";
    case "active":
      return "bg-blue-100 text-blue-700";
    default:
      return "bg-gray-100 text-gray-600";
  }
};

// ─────────────────────────────
// Dashboard
// ─────────────────────────────
const Dashboard = () => {
  const navigate = useNavigate();

  const [tests, setTests] = useState<Test[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  // FETCH
  const fetchTests = async () => {
    try {
      setLoading(true);
      const res = await API.get("/tests");
      setTests(res.data?.data || []);
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTests();
  }, []);

  // FILTER (FIXED)
  const filtered = useMemo(() => {
    return tests.filter((t) => {
      const searchText = search.toLowerCase();

      const matchSearch =
        t.name.toLowerCase().includes(searchText) ||
        t.subject.toLowerCase().includes(searchText);

      const status = t.status?.toLowerCase();
      const selectedStatus = filterStatus.toLowerCase();

      const matchStatus =
        selectedStatus === "all" || status === selectedStatus;

      return matchSearch && matchStatus;
    });
  }, [tests, search, filterStatus]);

  // STATS (FIXED)
  const stats = {
    total: tests.length,
    draft: tests.filter((t) => t.status?.toLowerCase() === "draft").length,
    live: tests.filter((t) => t.status?.toLowerCase() === "live").length,
    active: tests.filter((t) => t.status?.toLowerCase() === "active").length,
  };

  return (
    <div className="flex h-screen w-screen bg-gray-50 overflow-hidden">

      {/* SIDEBAR */}
      <Sidebar active="Dashboard" />

      {/* MAIN AREA */}
      <div className="flex flex-col flex-1 overflow-hidden">

        <Topbar />

        {/* SCROLL AREA */}
        <div className="flex-1 overflow-y-auto">

          <div className="max-w-[1400px] mx-auto p-8 space-y-6">

            {/* STATS */}
            <div className="grid grid-cols-4 gap-5">
              <StatCard title="Total Tests" value={stats.total} />
              <StatCard title="Live Tests" value={stats.live} />
              <StatCard title="Draft Tests" value={stats.draft} />
              <StatCard title="Active Tests" value={stats.active} />
            </div>

            {/* HEADER */}
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-semibold text-gray-800">
                  All Tests
                </h2>
                <p className="text-sm text-gray-500 mt-1">
                  Manage and track all your created tests
                </p>
              </div>

              <button
                onClick={() => navigate("/test-creation")}
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl flex items-center gap-2"
              >
                <Plus size={16} />
                Create Test
              </button>
            </div>

            {/* SEARCH + FILTER */}
            <div className="bg-white p-4 rounded-2xl border flex gap-3 items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search tests..."
                  className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-gray-50 border border-gray-200 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="border rounded-xl px-3 py-2.5 bg-white"
              >
                <option value="All">All</option>
                <option value="draft">Draft</option>
                <option value="live">Live</option>
                <option value="active">Active</option>
              </select>
            </div>

            {/* TABLE */}
            <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">

              <div className="max-h-[60vh] overflow-y-auto">

                <table className="w-full text-sm">

                  <thead className="sticky top-0 bg-gray-50 border-b">
                    <tr className="text-left text-gray-600">
                      <th className="p-4">Name</th>
                      <th>Subject</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th className="text-center">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan={5} className="text-center p-6">
                          Loading...
                        </td>
                      </tr>
                    ) : filtered.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="text-center p-6 text-gray-400">
                          No tests found
                        </td>
                      </tr>
                    ) : (
                      filtered.map((t) => (
                        <tr
                          key={t.id}
                          className="border-b border-gray-100 hover:bg-gray-50 transition"
                        >
                          <td className="p-4 font-medium text-gray-800">
                            {t.name}
                          </td>

                          <td className="text-gray-600">{t.subject}</td>

                          <td>
                            <span
                              className={`px-2 py-1 text-xs rounded-full ${getStatusStyle(
                                t.status
                              )}`}
                            >
                              {t.status}
                            </span>
                          </td>

                          <td className="text-gray-500">{t.created_at}</td>

                          <td className="flex justify-center gap-3 p-2">
  <Eye
    className="text-gray-500 hover:text-blue-600 cursor-pointer"
    size={16}
  />

  <Pencil
    className="text-gray-500 hover:text-green-600 cursor-pointer"
    size={16}
    onClick={() =>
      navigate(`/test-creation/edit/${t.id}`, {
        state: { test: t },
      })
    }
  />

  <Trash2
    className="text-gray-500 hover:text-red-600 cursor-pointer"
    size={16}
    onClick={() =>
      setTests((p) => p.filter((x) => x.id !== t.id))
    }
  />
</td>
                        </tr>
                      ))
                    )}
                  </tbody>

                </table>

              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;