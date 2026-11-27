import { useCallback, useMemo, type ReactElement } from "react";
import { FaTrash } from "react-icons/fa";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { Column } from "react-table";
import AdminPageHeader from "../../../components/admin/AdminPageHeader";
import AdminSidebar from "../../../components/admin/AdminSidebar";
import TableHOC from "../../../components/admin/TableHOC";
import { Skeleton } from "../../../components/loader";
import {
  useAllCouponsQuery,
  useDeleteCouponMutation,
} from "../../../redux/api/paymentAPI";
import { RootState } from "../../../redux/store";
import { Coupon } from "../../../types/api-types";
import { responseToast } from "../../../utils/features";

interface DataType {
  code: ReactElement;
  amount: number;
  action: ReactElement;
}

const columns: Column<DataType>[] = [
  {
    Header: "Code",
    accessor: "code",
  },
  {
    Header: "Discount",
    accessor: "amount",
    Cell: ({ value }) =>
      new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 2,
      }).format(Number(value)),
  },
  {
    Header: "Action",
    accessor: "action",
  },
];

const AllCoupons = () => {
  const { user } = useSelector((state: RootState) => state.userReducer);
  const { isLoading, data, isError, refetch } = useAllCouponsQuery(
    user?._id ?? "",
    { skip: !user?._id }
  );
  const [deleteCoupon] = useDeleteCouponMutation();

  const deleteHandler = useCallback(
    async (couponId: string) => {
      const response = await deleteCoupon(couponId);
      responseToast(response, null, "");
    },
    [deleteCoupon]
  );

  const rows = useMemo(
    () =>
      (data?.coupons ?? []).map((coupon: Coupon) => ({
        code: <code className="coupon-code">{coupon.code}</code>,
        amount: coupon.amount,
        action: (
          <button
            type="button"
            aria-label={`Delete coupon ${coupon.code}`}
            onClick={() => deleteHandler(coupon._id)}
          >
            <FaTrash aria-hidden="true" />
          </button>
        ),
      })),
    [data, deleteHandler]
  );

  const CouponsTable = useMemo(
    () =>
      TableHOC<DataType>(
        columns,
        rows,
        "admin-table-card",
        "Saved coupons",
        rows.length > 6,
        "No coupons have been created yet."
      ),
    [rows]
  );

  return (
    <div className="admin-container dashboard-layout admin-route-layout">
      <AdminSidebar />
      <main className="admin-route-main">
        <AdminPageHeader
          title="Coupon library"
          description="Review and manage the discount codes available in your store."
          action={
            <Link to="/admin/app/coupon" className="admin-primary-button">
              Create coupon
            </Link>
          }
        />
        <div className="admin-route-content">
          {isLoading ? (
            <Skeleton length={8} />
          ) : isError ? (
            <div className="admin-state-card" role="alert">
              <h2>Coupons are unavailable</h2>
              <p>We couldn&apos;t load your saved coupons. Please try again.</p>
              <button type="button" onClick={() => refetch()}>
                Try again
              </button>
            </div>
          ) : (
            <CouponsTable />
          )}
        </div>
      </main>
    </div>
  );
};

export default AllCoupons;
