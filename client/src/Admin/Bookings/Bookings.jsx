import React, { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";
import { axiosInstance } from "../../Config";

const Bookings = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const userId = searchParams.get("userId");
  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [dateFilter, setDateFilter] = useState("all");

  const limit = 10;

  useEffect(() => {
    fetchData(currentPage, searchTerm, dateFilter);
  }, [currentPage, searchTerm, dateFilter, userId]);

  const fetchData = async (page, search = "", filter = "all") => {
    try {
      let url = `/bookinglist?page=${page}&limit=${limit}&search=${encodeURIComponent(search)}&dateFilter=${filter}`;
      if (userId) url += `&userId=${userId}`;

      const response = await axiosInstance.get(url);
      if (response.data.success) {
        const bookingData = response.data.body || [];
        setBookings(Array.isArray(bookingData) ? bookingData : []);
        setTotalPages(1); 
      } else {
        setBookings([]);
      }
    } catch (error) {
      console.error("Fetch Error:", error);
      setBookings([]);
    }
  };

  const deleteBooking = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      try {
        /** * TRY OPTION 1 (Standard POST for your controller):
         * If this doesn't work, change .post to .delete below.
         */
        const response = await axiosInstance.delete(`/booking/${id}`);

        if (response.data.success) {
          Swal.fire("Deleted!", "Booking has been removed.", "success");
          fetchData(currentPage, searchTerm, dateFilter);
        } else {
          Swal.fire("Error!", response.data.message || "Failed to delete", "error");
        }
      } catch (error) {
        console.error("Delete Error:", error);
        Swal.fire(
          "Error!",
          error.response?.data?.message || "Server error while deleting",
          "error"
        );
      }
    }
  };

  return (
    <div id="layout-wrapper">
      <div className="main-content">
        <div className="page-content">
          <div className="container-fluid">
            <div className="card">
              <div className="card-body">
                
                {/* SEARCH */}
                <div className="mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search bookings..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setCurrentPage(1);
                    }}
                  />
                </div>

                {/* TABLE */}
                <div className="table-responsive">
                  <table className="table table-centered align-middle mb-0">
                    <thead>
                      <tr>
                        <th>Sr</th>
                        <th>Customer</th>
                        <th>Service</th>
                        <th>Price</th>
                        <th>Date & Time</th>
                        <th>Location</th>
                        <th className="text-end">Action</th>
                      </tr>
                    </thead>

                    <tbody>
                      {bookings.length > 0 ? (
                        bookings.map((booking, index) => (
                          <tr key={booking.id}>
                            <td>{(currentPage - 1) * limit + index + 1}</td>

                            {/* Using 'user' alias from backend */}
                            <td>
                              <strong>{booking.user?.name || "N/A"}</strong>
                              <br />
                              <small>{booking.user?.email}</small>
                            </td>

                            {/* Using 'subcategory' alias from backend */}
                            <td>{booking.subcategory?.name || "N/A"}</td>

                            <td>${booking.price || "0"}</td>

                            <td>
                              {booking.date || "N/A"}
                              <br />
                              <span className="badge bg-light text-primary">{booking.time}</span>
                            </td>

                            <td>{booking.location || "N/A"}</td>

                            <td className="text-end">
                              <button
                                className="btn btn-danger btn-sm"
                                onClick={() => deleteBooking(booking.id)}
                              >
                                <i className="fa fa-trash"></i> Delete
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="7" className="text-center py-4">
                            No bookings found
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                {/* PAGINATION */}
                <div className="d-flex justify-content-center mt-3">
                  <Stack spacing={2}>
                    <Pagination
                      count={totalPages}
                      page={currentPage}
                      onChange={(e, v) => setCurrentPage(v)}
                      color="error"
                    />
                  </Stack>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bookings;