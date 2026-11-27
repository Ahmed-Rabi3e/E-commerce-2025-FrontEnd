import { ReactElement, useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { FaTrash } from "react-icons/fa";
import { useSelector } from "react-redux";
import { Column } from "react-table";
import AdminPageHeader from "../../components/admin/AdminPageHeader";
import AdminSidebar from "../../components/admin/AdminSidebar";
import TableHOC from "../../components/admin/TableHOC";
import { Skeleton } from "../../components/loader";
import {
  useAllUsersQuery,
  useDeleteUserMutation,
} from "../../redux/api/userAPI";
import { RootState } from "../../redux/store";
import { CustomError } from "../../types/api-types";
import { responseToast } from "../../utils/features";

interface DataType {
  avatar: ReactElement;
  name: string;
  email: string;
  gender: string;
  role: string;
  action: ReactElement;
}

const columns: Column<DataType>[] = [
  {
    Header: "Avatar",
    accessor: "avatar",
  },
  {
    Header: "Name",
    accessor: "name",
  },
  {
    Header: "Gender",
    accessor: "gender",
  },
  {
    Header: "Email",
    accessor: "email",
  },
  {
    Header: "Role",
    accessor: "role",
  },
  {
    Header: "Action",
    accessor: "action",
  },
];

const Customers = () => {
  const { user } = useSelector((state: RootState) => state.userReducer);

  const { isLoading, data, isError, error } = useAllUsersQuery(
    user?._id ?? "",
    { skip: !user?._id }
  );

  const [rows, setRows] = useState<DataType[]>([]);

  const [deleteUser] = useDeleteUserMutation();

  const deleteHandler = useCallback(
    async (userId: string) => {
      if (!user?._id) return;
      const res = await deleteUser({ userId, adminUserId: user._id });
      responseToast(res, null, "");
    },
    [deleteUser, user]
  );

  if (isError) {
    const err = error as CustomError;
    toast.error(err.data.message);
  }

  useEffect(() => {
    if (data)
      setRows(
        data.users.map((i) => ({
          avatar: (
            <img
              style={{
                borderRadius: "50%",
              }}
              loading="lazy"
              src={i.photo}
              alt={i.name}
            />
          ),
          name: i.name,
          email: i.email,
          gender: i.gender ?? "",
          role: i.role,
          action: (
            <button
              aria-label={`Delete ${i.name}`}
              onClick={() => deleteHandler(i._id)}
            >
              <FaTrash />
            </button>
          ),
        }))
      );
  }, [data, deleteHandler]);

  const Table = TableHOC<DataType>(
    columns,
    rows,
    "admin-table-card",
    "Customers",
    rows.length > 6,
    isError ? "Unable to load customers." : "No customers found."
  )();

  return (
    <div className="admin-container dashboard-layout admin-route-layout">
      <AdminSidebar />
      <main className="admin-route-main">
        <AdminPageHeader
          title="Customer directory"
          description="Review customer accounts and manage access."
        />
        <div className="admin-route-content">
          {isLoading ? <Skeleton length={8} /> : Table}
        </div>
      </main>
    </div>
  );
};

export default Customers;
