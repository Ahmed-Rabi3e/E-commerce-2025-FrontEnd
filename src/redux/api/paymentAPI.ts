import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import {
  AllCouponsResponse,
  MessageResponse,
  NewCouponRequest,
} from "../../types/api-types";

export const paymentApi = createApi({
    reducerPath: "paymentApi",
    baseQuery: fetchBaseQuery({
      baseUrl: `${import.meta.env.VITE_SERVER}/api/v1/payment`,
    }),
    tagTypes: ["coupon"],
    endpoints: (builder) => ({
        newCoupon: builder.mutation<MessageResponse, NewCouponRequest>({
          query: ({ coupon, amount }) => ({
            url: "/coupon/new",
            method: "POST",
            body: { coupon, amount },
          }),
          invalidatesTags: [{ type: "coupon", id: "LIST" }],
        }),
        allCoupons: builder.query<AllCouponsResponse, string>({
          query: () => ({
            url: "/coupon/all",
            method: "GET",
          }),
          providesTags: [{ type: "coupon", id: "LIST" }],
        }),
      deleteCoupon: builder.mutation<MessageResponse, string>({
        query: (id) => ({
          url: `/coupon/${id}`,
          method: "DELETE",
        }),
        invalidatesTags: [{ type: "coupon", id: "LIST" }],
      })
    }),
  });


export const { useNewCouponMutation, useAllCouponsQuery, useDeleteCouponMutation } = paymentApi