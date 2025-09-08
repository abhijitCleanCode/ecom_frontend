import React, { useMemo } from "react";
import DataTable from "react-data-table-component";

import { ErrorFetchingData, NoDataMessage } from "../Error";
import SkeletonTable from "../SkeletonTable";

// Custom Style Table
export const customTableStyles = {
  headCells: {
    style: {
      backgroundColor: "#FDF2F8",
      color: "#252525",
      fontWeight: 800,
      fontSize: "14px",
      // borderBottom: "1px solid #dee2e6",
    },
  },
  cells: {
    style: (row, index) => ({
      fontSize: "18px",
      padding: "8px"
    }),
  },
  row: {
    style: (row, index) => ({
      backgroundColor: index % 2 == 0 ? "#000" : "#FFF",
      borderBottom: "1px solid #d1d5db",
      transition: "background-color 0.3s ease",
    }),
  },
};


const TableAllProduct = (props) => {
    const { data, isLoading, isSuccess, isError, error } = props;

    const dataTable = data?.data?.products || [];
    const currentPage = data?.data?.meta?.page || 1;
    const totalPage = data?.data?.meta?.totalPages || 1;

    const columns = useMemo(() => [
        {
            id: "name",
            name: "Name",
            cell: (row) => row.name || "N/A",
        },
        {
            id: "price",
            name: "Price",
            cell: (row) => row.price || "N/A",
        },
        {
            id: "stock",
            name: "Stock",
            cell: (row) => row.stock || "N/A",
        },
        {
            id: "category",
            name: "Category",
            cell: (row) => row.category || "N/A",
        }
    ]);

    return (
        <div>
            {isError ? (
                <ErrorFetchingData error={error} />
            ) : isLoading ? (
                <SkeletonTable />
            ) : isSuccess ? (
                <DataTable
                    columns={columns}
                    data={dataTable}
                    fixedHeader
                    fixedHeaderScrollHeight="54vh"
                    customStyles={customTableStyles}
                    persistTableHead
                    noDataComponent={<NoDataMessage title="Products" />}
                    />
            ) : null
            }
        </div>
    )
}

export default TableAllProduct;
