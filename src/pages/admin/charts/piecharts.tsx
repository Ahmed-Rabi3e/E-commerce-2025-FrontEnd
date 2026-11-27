import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import AdminPageHeader from "../../../components/admin/AdminPageHeader";
import AdminSidebar from "../../../components/admin/AdminSidebar";
import { DoughnutChart, PieChart } from "../../../components/admin/Charts";
import { Skeleton } from "../../../components/loader";
import { usePieQuery } from "../../../redux/api/dashboardAPI";
import { RootState } from "../../../redux/store";

const chartPalette = [
  "#4568e8",
  "#4ba99c",
  "#9e8be8",
  "#dea44d",
  "#e17b83",
  "#73a9c5",
];

const PieCharts = () => {
  const { user } = useSelector((state: RootState) => state.userReducer);
  const { isLoading, data, isError, refetch } = usePieQuery(
    user?._id ?? "",
    { skip: !user?._id }
  );
  const charts = data?.charts;

  if (isError) return <Navigate to={"/admin/dashboard"} />;

  return (
    <div className="admin-container dashboard-layout admin-route-layout">
      <AdminSidebar />
      <main className="admin-route-main">
        <AdminPageHeader
          title="Store composition"
          description="Explore how customers, products, and revenue are distributed."
        />
        {isLoading ? (
          <div className="admin-route-content">
            <Skeleton length={8} />
          </div>
        ) : !charts ? (
          <div className="admin-route-content">
            <div className="admin-state-card" role="alert">
              <h2>Chart data is unavailable</h2>
              <p>We couldn&apos;t load your store breakdowns. Please try again.</p>
              <button type="button" onClick={() => refetch()}>
                Try again
              </button>
            </div>
          </div>
        ) : (
          <div className="admin-route-content admin-chart-grid admin-chart-grid-pie">
            <section className="admin-chart-card">
              <div className="admin-chart-card-heading">
                <h2>Order fulfillment</h2>
                <p>Orders by fulfillment status</p>
              </div>
              <div className="admin-chart-plot admin-pie-plot">
                <PieChart
                  labels={["Processing", "Shipped", "Delivered"]}
                  data={[
                    charts.orderFullfillment.processing,
                    charts.orderFullfillment.shipped,
                    charts.orderFullfillment.delivered,
                  ]}
                  backgroundColor={chartPalette.slice(0, 3)}
                  maintainAspectRatio={false}
                />
              </div>
            </section>

            <section className="admin-chart-card">
              <div className="admin-chart-card-heading">
                <h2>Product categories</h2>
                <p>Share of products in each category</p>
              </div>
              {charts.productCategories.length ? (
                <div className="admin-chart-plot admin-pie-plot">
                  <DoughnutChart
                    labels={charts.productCategories.map(
                      (item) => Object.keys(item)[0]
                    )}
                    data={charts.productCategories.map(
                      (item) => Object.values(item)[0]
                    )}
                    backgroundColor={charts.productCategories.map(
                      (_, index) => chartPalette[index % chartPalette.length]
                    )}
                    maintainAspectRatio={false}
                  />
                </div>
              ) : (
                <p className="admin-chart-empty">
                  No product categories to display yet.
                </p>
              )}
            </section>

            <section className="admin-chart-card">
              <div className="admin-chart-card-heading">
                <h2>Stock availability</h2>
                <p>Products currently in and out of stock</p>
              </div>
              <div className="admin-chart-plot admin-pie-plot">
                <DoughnutChart
                  labels={["In stock", "Out of stock"]}
                  data={[
                    charts.stockAvailablity.inStock,
                    charts.stockAvailablity.outOfStock,
                  ]}
                  backgroundColor={["#4ba99c", "#e7ebf2"]}
                  cutout="68%"
                  maintainAspectRatio={false}
                />
              </div>
            </section>

            <section className="admin-chart-card">
              <div className="admin-chart-card-heading">
                <h2>Revenue distribution</h2>
                <p>Revenue allocation across costs and margin</p>
              </div>
              <div className="admin-chart-plot admin-pie-plot">
                <DoughnutChart
                  labels={[
                    "Marketing cost",
                    "Discount",
                    "Other costs",
                    "Production cost",
                    "Net margin",
                  ]}
                  data={[
                    charts.revenueDistribution.marketingCost,
                    charts.revenueDistribution.discount,
                    charts.revenueDistribution.burnt,
                    charts.revenueDistribution.productionCost,
                    charts.revenueDistribution.netMargin,
                  ]}
                  backgroundColor={chartPalette.slice(0, 5)}
                  maintainAspectRatio={false}
                />
              </div>
            </section>

            <section className="admin-chart-card">
              <div className="admin-chart-card-heading">
                <h2>Customer age groups</h2>
                <p>Customer distribution by age</p>
              </div>
              <div className="admin-chart-plot admin-pie-plot">
                <PieChart
                  labels={["Under 20", "20–40", "Over 40"]}
                  data={[
                    charts.usersAgeGroup.teen,
                    charts.usersAgeGroup.adult,
                    charts.usersAgeGroup.old,
                  ]}
                  backgroundColor={chartPalette.slice(2, 5)}
                  maintainAspectRatio={false}
                />
              </div>
            </section>

            <section className="admin-chart-card">
              <div className="admin-chart-card-heading">
                <h2>Account types</h2>
                <p>Administrators and customers</p>
              </div>
              <div className="admin-chart-plot admin-pie-plot">
                <DoughnutChart
                  labels={["Administrators", "Customers"]}
                  data={[
                    charts.adminCustomer.admin,
                    charts.adminCustomer.customer,
                  ]}
                  backgroundColor={["#9e8be8", "#4568e8"]}
                  cutout="68%"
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

export default PieCharts;
