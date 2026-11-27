import { useEffect, useState } from "react";
import { AiFillFileText } from "react-icons/ai";
import {
  FaChartBar,
  FaChartLine,
  FaChartPie,
  FaStopwatch,
} from "react-icons/fa";
import { HiMenuAlt4 } from "react-icons/hi";
import { IoIosPeople } from "react-icons/io";
import {
  RiCoupon3Fill,
  RiDashboardFill,
  RiShoppingBag3Fill,
  RiCloseFill,
} from "react-icons/ri";
import { Link, Location, useLocation } from "react-router-dom";
import { IconType } from "react-icons";
import logo from "../../assets/e-commerce-logo.svg";

const AdminSidebar = () => {
  const location = useLocation();

  const [showModal, setShowModal] = useState<boolean>(false);
  const [phoneActive, setPhoneActive] = useState<boolean>(
    window.innerWidth < 1100
  );

  const resizeHandler = () => {
    setPhoneActive(window.innerWidth < 1100);
    if (window.innerWidth >= 1100) setShowModal(false);
  };

  useEffect(() => {
    window.addEventListener("resize", resizeHandler);

    return () => {
      window.removeEventListener("resize", resizeHandler);
    };
  }, []);

  return (
    <>
      {phoneActive && (
        <button
          id="hamburger"
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={showModal}
          onClick={() => setShowModal(true)}
        >
          <HiMenuAlt4 />
        </button>
      )}

      {phoneActive && showModal && (
        <button
          className="admin-sidebar-backdrop"
          type="button"
          aria-label="Close navigation menu"
          onClick={() => setShowModal(false)}
        />
      )}

      <aside
        className={`admin-sidebar${phoneActive ? " admin-sidebar-mobile" : ""}${
          showModal ? " is-open" : ""
        }`}
        aria-label="Admin navigation"
        onClick={(event) => {
          if (
            phoneActive &&
            event.target instanceof Element &&
            event.target.closest("a")
          ) {
            setShowModal(false);
          }
        }}
      >
        {phoneActive && (
          <button
            id="close-sidebar"
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setShowModal(false)}
          >
            <RiCloseFill />
          </button>
        )}
        <Link to="/">
          <img src={logo} alt="Store logo" loading="lazy" className="sidebar-logo" />
        </Link>
        <DivOne location={location} />
        <DivTwo location={location} />
        <DivThree location={location} />
      </aside>
    </>
  );
};

const DivOne = ({ location }: { location: Location }) => (
  <div>
    <h5>Dashboard</h5>
    <ul>
      <Li
        url="/admin/dashboard"
        text="Dashboard"
        Icon={RiDashboardFill}
        location={location}
      />
      <Li
        url="/admin/product"
        text="Product"
        Icon={RiShoppingBag3Fill}
        location={location}
      />
      <Li
        url="/admin/customer"
        text="Customer"
        Icon={IoIosPeople}
        location={location}
      />
      <Li
        url="/admin/transaction"
        text="Transaction"
        Icon={AiFillFileText}
        location={location}
      />
    </ul>
  </div>
);

const DivTwo = ({ location }: { location: Location }) => (
  <div>
    <h5>Charts</h5>
    <ul>
      <Li
        url="/admin/chart/bar"
        text="Bar"
        Icon={FaChartBar}
        location={location}
      />
      <Li
        url="/admin/chart/pie"
        text="Pie"
        Icon={FaChartPie}
        location={location}
      />
      <Li
        url="/admin/chart/line"
        text="Line"
        Icon={FaChartLine}
        location={location}
      />
    </ul>
  </div>
);

const DivThree = ({ location }: { location: Location }) => (
  <div>
    <h5>Apps</h5>
    <ul>
      <Li
        url="/admin/app/stopwatch"
        text="Stopwatch"
        Icon={FaStopwatch}
        location={location}
      />
      <Li
        url="/admin/app/coupon"
        text="Coupon"
        Icon={RiCoupon3Fill}
        location={location}
      />
    </ul>
  </div>
);

interface LiProps {
  url: string;
  text: string;
  location: Location;
  Icon: IconType;
}
const Li = ({ url, text, location, Icon }: LiProps) => (
  <li>
    <Link
      to={url}
      className={`admin-nav-link${
        location.pathname === url ||
        (url !== "/admin/dashboard" && location.pathname.startsWith(`${url}/`))
          ? " active"
          : ""
      }`}
      aria-current={location.pathname === url ? "page" : undefined}
    >
      <Icon aria-hidden="true" />
      {text}
    </Link>
  </li>
);

export default AdminSidebar;
