import {
  ArrowDownRight,
  ArrowUpRight,
  Banknote,
  Bell,
  Package,
  Search,
  ShoppingBag,
  UsersRound,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useSelector } from "react-redux";
import AdminSidebar from "../../components/admin/AdminSidebar";
import { BarChart, DoughnutChart } from "../../components/admin/Charts";
import Table from "../../components/admin/DashboardTable";
import { Skeleton } from "../../components/loader";
import { useStatsQuery } from "../../redux/api/dashboardAPI";
import { RootState } from "../../redux/store";
import { getLastMonths } from "../../utils/features";

const { last6Months: months } = getLastMonths();

const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

const Dashboard = () => {
  const { user } = useSelector((state: RootState) => state.userReducer);
  const { isLoading, data, isError, refetch } = useStatsQuery(user?._id ?? "", {
    skip: !user?._id,
  });
  const [search, setSearch] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const stats = data?.stats;

  useEffect(() => {
    const handleSearchShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleSearchShortcut);
    return () => window.removeEventListener("keydown", handleSearchShortcut);
  }, []);

  const transactions = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!stats || !query) return stats?.latestTransaction ?? [];

    return stats.latestTransaction.filter((transaction) =>
      [
        transaction._id,
        transaction.status,
        transaction.quantity,
        transaction.discount,
        transaction.amount,
      ].some((value) => String(value).toLowerCase().includes(query))
    );
  }, [search, stats]);

  return (
    <div className="admin-container dashboard-layout">
      <AdminSidebar />
      <main className="dashboard">
        <header className="dashboard-topbar">
          <label className="dashboard-search">
            <Search size={17} aria-hidden="true" />
            <span className="sr-only">Search transactions</span>
            <input
              type="search"
              ref={searchInputRef}
              placeholder="Search transactions..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <kbd>⌘ K</kbd>
          </label>

          <div className="dashboard-account">
            <span className="dashboard-notification" aria-hidden="true">
              <Bell size={18} />
              <i />
            </span>
            <span className="dashboard-account-divider" />
            {user?.photo ? (
              <img src={user.photo} loading="lazy" alt="" />
            ) : (
              <span className="dashboard-avatar-fallback" aria-hidden="true">
                {user?.name?.charAt(0).toUpperCase() ?? "A"}
              </span>
            )}
            <span className="dashboard-account-name">
              <strong>{user?.name ?? "Admin"}</strong>
              <small>Administrator</small>
            </span>
          </div>
        </header>

        <div className="dashboard-content">
          {isLoading ? (
            <Skeleton length={20} />
          ) : stats ? (
            <>
              <div className="dashboard-title-row">
                <div>
                  <p className="dashboard-eyebrow">OVERVIEW</p>
                  <h1>Dashboard</h1>
                  <p className="dashboard-subtitle">
                    Welcome back, {user?.name?.split(" ")[0] ?? "there"}. Here&apos;s
                    what&apos;s happening with your store.
                  </p>
                </div>
                <div className="dashboard-period">
                  <span className="dashboard-period-dot" />
                  All-time totals
                </div>
              </div>

              <section className="widget-container" aria-label="Key metrics">
                <WidgetItem
                  percent={stats.changePercent.revenue}
                  amount
                  value={stats.count.revenue}
                  heading="Total revenue"
                  tone="blue"
                  icon={<Banknote size={19} />}
                />
                <WidgetItem
                  percent={stats.changePercent.user}
                  value={stats.count.user}
                  heading="Customers"
                  tone="teal"
                  icon={<UsersRound size={19} />}
                />
                <WidgetItem
                  percent={stats.changePercent.order}
                  value={stats.count.order}
                  heading="Orders"
                  tone="amber"
                  icon={<ShoppingBag size={19} />}
                />
                <WidgetItem
                  percent={stats.changePercent.product}
                  value={stats.count.product}
                  heading="Products"
                  tone="violet"
                  icon={<Package size={19} />}
                />
              </section>

              <section className="graph-container" aria-label="Store analytics">
                <div className="revenue-chart dashboard-card">
                  <div className="dashboard-card-heading">
                    <div>
                      <p className="dashboard-card-kicker">PERFORMANCE</p>
                      <h2>Revenue &amp; orders</h2>
                    </div>
                    <div className="chart-legend" aria-label="Chart legend">
                      <span>
                        <i className="legend-revenue" /> Revenue
                      </span>
                      <span>
                        <i className="legend-orders" /> Orders
                      </span>
                    </div>
                  </div>
                  <div className="revenue-chart-plot">
                    <BarChart
                      labels={months}
                      data_1={stats.chart.revenue}
                      data_2={stats.chart.order}
                      title_1="Revenue"
                      title_2="Orders"
                      bgColor_1="#4568e8"
                      bgColor_2="#c8d1f6"
                      maintainAspectRatio={false}
                    />
                  </div>
                </div>

                <div className="dashboard-categories dashboard-card">
                  <div className="dashboard-card-heading">
                    <div>
                      <p className="dashboard-card-kicker">PRODUCT MIX</p>
                      <h2>Inventory</h2>
                    </div>
                  </div>
                  {stats.categoryCount.length ? (
                    <div className="category-list">
                      {stats.categoryCount.map((item) => {
                        const [heading, value] = Object.entries(item)[0];
                        return (
                          <CategoryItem
                            key={heading}
                            value={value}
                            heading={heading}
                          />
                        );
                      })}
                    </div>
                  ) : (
                    <p className="dashboard-empty">
                      No product categories to display yet.
                    </p>
                  )}
                </div>
              </section>

              <section
                className="transaction-container"
                aria-label="Customers and recent transactions"
              >
                <div className="gender-chart dashboard-card">
                  <div className="dashboard-card-heading">
                    <div>
                      <p className="dashboard-card-kicker">CUSTOMERS</p>
                      <h2>Audience</h2>
                    </div>
                  </div>
                  <div className="gender-chart-content">
                    <div className="gender-chart-plot">
                      <DoughnutChart
                        labels={["Female", "Male"]}
                        data={[stats.userRatio.female, stats.userRatio.male]}
                        backgroundColor={["#a994f5", "#4568e8"]}
                        cutout="78%"
                        legends={false}
                        maintainAspectRatio={false}
                      />
                      <div className="gender-chart-total">
                        <strong>
                          {(
                            stats.userRatio.female + stats.userRatio.male
                          ).toLocaleString()}
                        </strong>
                        <span>customers</span>
                      </div>
                    </div>
                    <div className="gender-chart-legend">
                      <span>
                        <i className="legend-female" /> Female
                        <strong>{stats.userRatio.female.toLocaleString()}</strong>
                      </span>
                      <span>
                        <i className="legend-male" /> Male
                        <strong>{stats.userRatio.male.toLocaleString()}</strong>
                      </span>
                    </div>
                  </div>
                </div>
                <div className="dashboard-table-card dashboard-card">
                  {search && transactions.length === 0 ? (
                    <>
                      <div className="dashboard-card-heading">
                        <div>
                          <p className="dashboard-card-kicker">ORDERS</p>
                          <h2>Recent transactions</h2>
                        </div>
                      </div>
                      <p className="dashboard-empty">
                        No transactions match &ldquo;{search}&rdquo;.
                      </p>
                    </>
                  ) : (
                    <Table data={transactions} />
                  )}
                </div>
              </section>
            </>
          ) : (
            <div className="dashboard-error" role="alert">
              <h1>
                {isError
                  ? "Dashboard data is unavailable"
                  : "No dashboard data available"}
              </h1>
              <p>
                {isError
                  ? "We couldn't load your store metrics. Please try again."
                  : "Store metrics will appear here once they are available."}
              </p>
              <button type="button" onClick={() => refetch()}>
                Try again
              </button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

interface WidgetItemProps {
  heading: string;
  value: number;
  percent: number;
  tone: "blue" | "teal" | "amber" | "violet";
  icon: React.ReactNode;
  amount?: boolean;
}

const WidgetItem = ({
  heading,
  value,
  percent,
  tone,
  icon,
  amount = false,
}: WidgetItemProps) => {
  const isPositive = percent > 0;
  const cappedPercent = Math.min(Math.abs(percent), 9999);

  return (
    <article className={`widget metric-card metric-card-${tone}`}>
      <div className="metric-card-top">
        <span className="metric-icon">{icon}</span>
        {percent === 0 ? (
          <span className="metric-change metric-change-neutral">No change</span>
        ) : (
          <span
            className={`metric-change ${
              isPositive ? "metric-change-positive" : "metric-change-negative"
            }`}
          >
            {isPositive ? (
              <ArrowUpRight size={14} />
            ) : (
              <ArrowDownRight size={14} />
            )}
            {isPositive ? "+" : "-"}
            {cappedPercent}%
          </span>
        )}
      </div>
      <div className="widget-info">
        <p>{heading}</p>
        <h3>{amount ? formatCurrency(value) : value.toLocaleString()}</h3>
        <span className="metric-period">vs. previous month</span>
      </div>
    </article>
  );
};

interface CategoryItemProps {
  value: number;
  heading: string;
}

const CategoryItem = ({ value, heading }: CategoryItemProps) => (
  <div className="category-item">
    <div className="category-item-label">
      <h3>{heading}</h3>
      <span>{value}%</span>
    </div>
    <div
      className="category-item-track"
      role="progressbar"
      aria-label={`${heading} inventory share`}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div style={{ width: `${Math.min(Math.max(value, 0), 100)}%` }} />
    </div>
  </div>
);

export default Dashboard;
