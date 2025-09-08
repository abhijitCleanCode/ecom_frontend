import { useLocation } from "react-router-dom";
import {
  FilePlus,
  Home,
  Plus,
  Shirt,
  ShoppingCart,
  Tag,
} from "lucide-react";
import { useSidebar } from "@/components/ui/sidebar";
import {
  Sidebar,
  SidebarContent,
} from "@/components/ui/sidebar";
import MenuItem from "./MenuItem";
import { useSelector } from "react-redux";

const menuItems = [
  {
    id: "home",
    title: "Home",
    icon: Home,
    to: "/",
  },
  {
    id: "product-management",
    title: "Product Management",
    type: "subheading",
    children: [
        {
            id: "all-products",
            title: "All Products",
            icon: Shirt,
            to: "/dashboard/all-products",
        },
        {
            id: "create-product",
            title: "Create Product",
            icon: Plus,
            to: "/dashboard/create-product",
        }
    ]
  },
  {
    id: "user-management",
    title: "Order Management",
    type: "subheading",
    children: [
      {
        id: "all-orders",
        title: "All Orders",
        icon: ShoppingCart,
        to: "/dashboard/all-orders",
      },
    ],
  },
  {
    id: "coupan",
    title: "Coupan Management",
    type: "subheading",
    children: [
      {
        id: "all-coupan",
        title: "All Coupan",
        icon: Tag,
        to: "/dashboard/all-coupans",
      },
      {
        id: "create-coupan",
        title: "Create Coupan",
        icon: Plus,
        to: "/dashboard/create-coupan",
      },
    ],
  },
];

// main container
const AppSidebar = () => {
  const { open } = useSidebar();
  const user = useSelector((state) => state.auth.user);
  const userRole = user.accountType;

  const location = useLocation();
  const pathname = location.pathname;

  return (
    <Sidebar
      variant="floating"
      className="bg-[#EDF9FD] h-[calc(100vh-64px)] mt-16"
      collapsible="icon"
    >
      {/* <SidebarHeader>{open ? "Payment System" : "PS"}</SidebarHeader> */}
      <SidebarContent className="ml-2">
        <nav className="space-y-1">
          {menuItems.map((item) => (
            <MenuItem key={item.id} item={item} />
          ))}
        </nav>
      </SidebarContent>
      {/* <SidebarFooter>{open ? <span>{user.name}</span> : ""}</SidebarFooter> */}
    </Sidebar>
  );
};

export default AppSidebar;
