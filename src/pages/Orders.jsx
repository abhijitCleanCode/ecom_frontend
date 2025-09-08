import React from "react";
import { CursorCard, CursorCardsContainer } from "@/components/CursorCard";
import { useGetOrderGenericQuery } from "@/services/api/orderApiSlice";
import { IndianRupee, Loader2 } from "lucide-react";
import { useSelector } from "react-redux";

const formatDateTime = function (isoDate) {
  const date = new Date(isoDate);

  const format = {
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "numeric",
    // second: "numeric",
    hour12: true,
  };

  return date.toLocaleString("en-US", format);
};

const Orders = () => {
  const user = useSelector((state) => state.auth.user);
  console.log("user: ", user);

  const { data, isLoading } = useGetOrderGenericQuery({ userId: user._id });

  return (
    <section className="sm:px-16 px-6 sm:py-16 py-10">
      <div className="flex items-center justify-between mb-16">
        <article className="flex items-center gap-4">
          <h1 className="header">Your Orders</h1>
        </article>
      </div>

      <div className="px-6 py-4">
        {isLoading ? (
          <div className="flex items-center gap-2">
            <Loader2 /> Loading
          </div>
        ) : (
          <CursorCardsContainer>
            {data?.data?.orders.map((order, index) => (
              <CursorCard key={index}>
                <article className="flex items-center justify-between mb-2">
                  <h3 className="text-[20px] font-medium">{order.product}</h3>
                  <p className="text-[18px] font-normal">
                    Category: {order.productCategory}
                  </p>
                </article>
                <hr />

                <ul className="my-2">
                  <li className="text-[18px] font-normal">
                    Ordered on: {formatDateTime(order.createdAt)}
                  </li>
                  <li className="text-[18px] font-normal">
                    Price: {order.productListingPrice}
                  </li>
                  <li className="text-[18px] font-normal">
                    Quantity: {order.orderQuantity}
                  </li>
                  <li className="text-[18px] font-normal">
                    Coupan: {order.appliedCoupans}
                  </li>
                  <li className="text-[18px] font-normal">
                    Avail Discount: {order.discount}
                  </li>
                  <li className="text-[18px] font-normal flex items-center">
                    Total: <IndianRupee size={12} /> {order.total}
                  </li>
                </ul>
                <hr />

                <p className="text-sm font-normal mt-2">
                  Delivery: {order.customerAddress}
                </p>
              </CursorCard>
            ))}
          </CursorCardsContainer>
        )}
      </div>
    </section>
  );
};

export default Orders;
