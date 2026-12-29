"use client";
import { loginSuccess } from "@/store/slice/auth-slice";
import { useDispatch } from "react-redux";
import { useEffect } from "react";

const UserAccessWrapper = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const userInfo = localStorage.getItem("userInfo");
    const authToken = localStorage.getItem("authToken");
    if (userInfo && authToken) {
      dispatch(loginSuccess({ user: JSON.parse(userInfo), authToken }));
    }
  }, [dispatch]);

  return null;
};

export default UserAccessWrapper;
