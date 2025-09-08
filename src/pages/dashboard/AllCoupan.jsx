import { CursorCard, CursorCardsContainer } from "@/components/CursorCard";
import { Button } from "@/components/ui/button";
import { useGetCoupanQuery } from "@/services/api/coupanApiSlice";
import { Loader, Plus } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router";

const formatDate = function (isoDate) {
  const date = new Date(isoDate);

  const format = {
    month: "long",
    day: "numeric",
    year: "numeric",
  };

  return date.toLocaleString("en-US", format);
};

const AllCoupan = () => {
  const navigate = useNavigate();

  const { data, isLoading: isCoupanLoading } = useGetCoupanQuery();

  return (
    <section className="sm:px-16 px-6 sm:py-16 py-10">
      <div className="flex items-center justify-between mb-16">
        <article className="flex items-center gap-4">
          <h2 className="header">All Coupan</h2>
        </article>

        <Button className="bg-violet-500 text-white hover:bg-violet-600" onClick={() => navigate("/dashboard/create-coupan")}>
          <Plus color="#fff" size={24} /> Coupan
        </Button>
      </div>

      <div className="px-6">
        {isCoupanLoading ? (
          <div className="flex items-center gap-2">
            <Loader /> Loading
          </div>
        ) : (
          <CursorCardsContainer>
            {data?.data?.coupans?.map((coupan) => (
              <CursorCard key={coupan._id}>
                <article className="flex flex-wrap items-center justify-between mb-2">
                  <h3 className="text-[20px] font-medium">{coupan.code}</h3>
                  <p className="text-[18px] font-normal">
                    Discount: {coupan.discount}%
                  </p>
                </article>
                <hr />
                <ul>
                  <li className="flex items-center justify-between mb-2">
                    Description: {coupan.description}
                  </li>
                  <li className="flex items-center justify-between mb-2">
                    Login count: {coupan.minLoginCount}
                  </li>
                  <li className="flex items-center justify-between mb-2">
                    Order count: {coupan.minOrderValue}
                  </li>
                  <li className="flex items-center justify-between mb-2">
                    Valid From: {formatDate(coupan.validFrom)}
                  </li>
                  <li className="flex items-center mb-2">
                    Usage: {coupan.usageLimit}
                  </li>
                </ul>
              </CursorCard>
            ))}
          </CursorCardsContainer>
        )}
      </div>
    </section>
  );
};

export default AllCoupan;
