import { Bell } from "lucide-react";
import { ReactNode } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";

interface AdminPageHeaderProps {
  title: string;
  description: string;
  action?: ReactNode;
}

const AdminPageHeader = ({
  title,
  description,
  action,
}: AdminPageHeaderProps) => {
  const { user } = useSelector((state: RootState) => state.userReducer);

  return (
    <header className="admin-route-header">
      <div className="admin-route-header-copy">
        <div>
          <p className="admin-route-eyebrow">STORE ADMIN</p>
          <h1>{title}</h1>
          <p className="admin-route-description">{description}</p>
        </div>
        {action}
      </div>

      <div className="dashboard-account">
        <span className="dashboard-notification" aria-hidden="true">
          <Bell size={18} />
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
  );
};

export default AdminPageHeader;
