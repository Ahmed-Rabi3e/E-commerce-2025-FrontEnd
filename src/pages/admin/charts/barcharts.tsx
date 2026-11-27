import { useSelector } from "react-redux";
import AdminPageHeader from "../../../components/admin/AdminPageHeader";
import AdminSidebar from "../../../components/admin/AdminSidebar";
import { BarChart } from "../../../components/admin/Charts";
import { RootState } from "../../../redux/store";
import { useBarQuery } from "../../../redux/api/dashboardAPI";
import { Skeleton } from "../../../components/loader";
import { getLastMonths } from "../../../utils/features";

const { last12Months, last6Months } = getLastMonths();

const Barcharts = () => {
  const { user } = useSelector((state: RootState) => state.userReducer);

  const { isLoading, data, isError } = useBarQuery(user?._id ?? "", {
    skip: !user?._id,
  });

  const products = data?.charts.products || [];
  const orders = data?.charts.orders || [];
  const users = data?.charts.users || [];

  return (
    <div className="admin-container dashboard-layout admin-route-layout">
      <AdminSidebar />
      <main className="admin-route-main">
        <AdminPageHeader
          title="Bar analytics"
          description="Compare monthly product, customer, and order activity."
        />
        {isLoading ? (
          <div className="admin-route-content">
            <Skeleton length={8} />
          </div>
        ) : isError || !data ? (
          <div className="admin-route-content">
            <div className="admin-state-card" role="alert">
              <h2>Analytics are unavailable</h2>
              <p>We couldn&apos;t load your bar chart data. Please try again.</p>
            </div>
          </div>
        ) : (
          <div className="admin-route-content admin-chart-grid admin-chart-grid-bar">
            <section className="admin-chart-card">
              <div className="admin-chart-card-heading">
                <h2>Products &amp; customers</h2>
                <p>Monthly totals over the last six months</p>
              </div>
              <div className="admin-chart-plot admin-bar-plot">
                <BarChart
                  data_1={products}
                  data_2={users}
                  labels={last6Months}
                  title_1="Products"
                  title_2="Users"
                  bgColor_1="#4568e8"
                  bgColor_2="#9e8be8"
                  maintainAspectRatio={false}
                />
              </div>
            </section>

            <section className="admin-chart-card">
              <div className="admin-chart-card-heading">
                <h2>Orders throughout the year</h2>
                <p>Monthly order volume over the last twelve months</p>
              </div>
              <div className="admin-chart-plot admin-bar-plot admin-bar-plot-tall">
                <BarChart
                  horizontal={true}
                  data_1={orders}
                  data_2={[]}
                  title_1="Orders"
                  title_2=""
                  bgColor_1="#4ba99c"
                  bgColor_2=""
                  labels={last12Months}
                />
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
};

export default Barcharts;
