"use client";

import React from "react";
import ReactPaginate from "react-paginate";

interface PaginationProps {
  pageCount: number;
  onPageChange: (selectedItem: { selected: number }) => void;
}

const Pagination: React.FC<PaginationProps> = ({ pageCount, onPageChange }) => {
  return (
    <div className="flex bg-white justify-center mt-8 p-4">
      <ReactPaginate
        previousLabel="< Previous"
        nextLabel="Next >"
        breakLabel="..."
        onPageChange={onPageChange}
        pageCount={pageCount}
        marginPagesDisplayed={2}
        pageRangeDisplayed={3}
        containerClassName="flex gap-2 pagination"
        pageClassName="px-3 py-1 border rounded-md cursor-pointer text-gray-700 hover:bg-orange-100"
        activeClassName="bg-orange-500 text-white"
        previousClassName="px-3 py-1 border rounded-md cursor-pointer text-gray-700 hover:bg-orange-100"
        nextClassName="px-3 py-1 border rounded-md cursor-pointer text-gray-700 hover:bg-orange-100"
        breakClassName="px-3 py-1 text-gray-500"
      />
    </div>
  );
};

export default Pagination;
