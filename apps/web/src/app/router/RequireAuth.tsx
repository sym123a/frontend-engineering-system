import { Navigate, Outlet, useLocation } from "react-router";

// 是否具备权限
// 因为目前是预留一个权限扩展位，因为暂时把这里做一个硬编码
const isAuthenticated = true;

export function RequireAuth() {
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/" replace state={{ from: location }} />;
  }
  //   页面显示位置
  return <Outlet />;
}
