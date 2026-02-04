import React, { useEffect, useState } from "react";
import axios from "axios";
import { backendUrl, currency } from "../App.jsx";
import { toast } from "react-toastify";
import { assets } from "../assets/assets.js";

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([]);

  const fetachAllOrders = async () => {
    if (!token) return;

    try {
      const responce = await axios.post(
        `${backendUrl}/api/order/list`,
        {},
        { headers: { token } }
      );
      console.log(responce.data.orders);
      if (responce.data.success) {
        setOrders(responce.data.orders);
      } else {
        toast.error(responce.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleOrderStatus = async (event, orderId) => {
  try {
    const responce = await axios.post(
      `${backendUrl}/api/order/status`,
      {
        orderId,
        status: event.target.value,
      },
      {
        headers: { token },
      }
    );

    if (responce.data.success) {
      fetachAllOrders(); // refresh orders
      toast.success("Order status updated");
    } else {
      toast.error("Order status error");
    }
  } catch (error) {
    console.log(error.message);
    toast.error(error.message);
  }
};


  useEffect(() => {
    fetachAllOrders();
  }, [token]);

  return (
    <div className="min-h-screen bg-gray-100 px-3 py-6 sm:px-6 lg:px-10">
      <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-6">
        My Orders
      </h3>

      <div className="space-y-6">
        {orders.map((order, index) => (
          <div
            key={index}
            className="bg-white rounded-lg border border-gray-200 shadow-sm"
          >
            {/* Order Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b bg-gray-50">
              <div className="flex items-center gap-3">
                <img src={assets.parcel_icon} alt="" className="w-6 h-6" />
                <p className="text-sm font-medium text-gray-700">
                  Order #{index + 1}
                </p>
              </div>

              <p className="text-sm text-gray-500">
                {new Date(order.date).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </div>

            {/* Items */}
            <div className="divide-y">
              {order.items.map((item, i) => (
                <div key={i} className="flex gap-4 p-4">
                  <img
                    src={item.image[0]}
                    alt=""
                    className="w-20 h-20 object-cover rounded-md border"
                  />

                  <div className="flex-1">
                    <p className="text-sm sm:text-base font-medium text-gray-800">
                      {item.name}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                      Qty: {item.quantity}
                    </p>

                    {/* Mobile price */}
                    <p className="mt-2 text-base font-semibold text-gray-900 sm:hidden">
                      ₹{item.price}
                    </p>
                  </div>

                  {/* Desktop price */}
                  <p className="hidden sm:block text-base font-semibold text-gray-900">
                    ₹{item.price}
                  </p>
                </div>
              ))}
            </div>

            {/* Address + Total */}
            <div className="px-4 py-4 bg-gray-50 border-t grid gap-4 sm:grid-cols-2">
              {/* Address */}
              <div className="text-sm text-gray-700 leading-relaxed">
                <p className="font-medium text-gray-900">
                  {order.address.firstName} {order.address.lastName}
                </p>
                <p>{order.address.email}</p>
                <p>+91 {order.address.phone}</p>
                <p className="mt-1">
                  {order.address.street}, {order.address.city},{" "}
                  {order.address.state} – {order.address.zipcode}
                </p>
                <p>{order.address.country}</p>
              </div>

              {/* Total */}
              <div className="flex sm:justify-end items-end">
                <div className="text-right">
                  <p className="text-sm text-gray-500">Total Amount</p>
                  <p className="text-lg font-semibold text-blue-600">
                    {currency}
                    {order.amount}
                  </p>
                  <select
  value={order.status}
  onChange={(event) => handleOrderStatus(event, order._id)}
  className="mt-2 w-full sm:w-auto border border-gray-300 bg-white text-sm text-gray-700 
             rounded-md px-3 py-2 focus:outline-none focus:ring-2 
             focus:ring-blue-500 focus:border-blue-500 cursor-pointer"
>
  <option value="Order Placed">Order Placed</option>
  <option value="Packing">Packing</option>
  <option value="Shipped">Shipped</option>
  <option value="Out For Delivery">Out For Delivery</option>
  <option value="Delivered">Delivered</option>
</select>

                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
