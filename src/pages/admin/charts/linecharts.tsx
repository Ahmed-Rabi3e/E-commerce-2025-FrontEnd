import { useSelector } from "react-redux";
import AdminPageHeader from "../../../components/admin/AdminPageHeader";
import AdminSidebar from "../../../components/admin/AdminSidebar";
import { LineChart } from "../../../components/admin/Charts";
import { Skeleton } from "../../../components/loader";
import { useLineQuery } from "../../../redux/api/dashboardAPI";
import { RootState } from "../../../redux/store";
import { getLastMonths } from "../../../utils/features";

const { last12Months: months } = getLastMonths();

const Linecharts = () => {
  const { user } = useSelector((state: RootState) => state.userReducer);

  const { isLoading, data, isError } = useLineQuery(user?._id ?? "", {
    skip: !user?._id,
  });

  const products = data?.charts.products || [];
  const users = data?.charts.users || [];
  const revenue = data?.charts.revenue || [];
  const discount = data?.charts.discount || [];

  return (
    <div className="admin-container dashboard-layout admin-route-layout">
      <AdminSidebar />
      <main className="admin-route-main">
        <AdminPageHeader
          title="Performance trends"
          description="Follow key store metrics as they change month to month."
        />
        {isLoading ? (
          <div className="admin-route-content">
            <Skeleton length={8} />
          </div>
        ) : isError || !data ? (
          <div className="admin-route-content">
            <div className="admin-state-card" role="alert">
              <h2>Analytics are unavailable</h2>
              <p>We couldn&apos;t load your trend data. Please try again.</p>
            </div>
          </div>
        ) : (
          <div className="admin-route-content admin-chart-grid admin-chart-grid-line">
            <section className="admin-chart-card">
              <div className="admin-chart-card-heading">
                <h2>Active users</h2>
                <p>Customer growth over the last twelve months</p>
              </div>
              <div className="admin-chart-plot">
                <LineChart
                  data={users}
                  label="Users"
                  borderColor="#4568e8"
                  labels={months}
                  backgroundColor="rgba(69, 104, 232, 0.12)"
                  maintainAspectRatio={false}
                />
              </div>
            </section>

            <section className="admin-chart-card">
              <div className="admin-chart-card-heading">
                <h2>Product catalog</h2>
                <p>Total product count throughout the year</p>
              </div>
              <div className="admin-chart-plot">
                <LineChart
                  data={products}
                  backgroundColor="rgba(158, 139, 232, 0.14)"
                  borderColor="#9e8be8"
                  labels={months}
                  label="Products"
                  maintainAspectRatio={false}
                />
              </div>
            </section>

            <section className="admin-chart-card">
              <div className="admin-chart-card-heading">
                <h2>Revenue</h2>
                <p>Monthly revenue performance</p>
              </div>
              <div className="admin-chart-plot">
                <LineChart
                  data={revenue}
                  backgroundColor="rgba(75, 169, 156, 0.14)"
                  borderColor="#4ba99c"
                  label="Revenue"
                  labels={months}
                  maintainAspectRatio={false}
                />
              </div>
            </section>

            <section className="admin-chart-card">
              <div className="admin-chart-card-heading">
                <h2>Discounts</h2>
                <p>Discount volume by month</p>
              </div>
              <div className="admin-chart-plot">
                <LineChart
                  data={discount}
                  backgroundColor="rgba(222, 164, 77, 0.15)"
                  borderColor="#dea44d"
                  label="Discount"
                  labels={months}
                  maintainAspectRatio={false}
                />
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
};

export default Linecharts;
