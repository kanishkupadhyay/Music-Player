"use client";
import { loginSuccess } from "@/store/slice/auth-slice";
import { useDispatch } from "react-redux";

const UserAccessWrapper = () => {
  const dispatch = useDispatch();
  const userInfo = localStorage.getItem("userInfo");
  const authToken = localStorage.getItem("authToken");
  if (userInfo)
    dispatch(loginSuccess({ user: JSON.parse(userInfo ?? ""), authToken }));

  return null;
};

export default UserAccessWrapper;
