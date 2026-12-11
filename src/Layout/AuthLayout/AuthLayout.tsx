import Brand from "../../Components/Brand/Brand";
import { NavLink, Outlet } from "react-router-dom";

export default function AuthLayout() {
  return (
    <section className="bg-slate-100 p-5 h-screen ">
      <div className="container mx-auto">
        <div className="flex justify-between flex-wrap items-center">
          <div className="md:w-6/12 px-3 w-full">
            <Brand />
          </div>

          <div className="md:w-5/12 w-full ">
            <div className="bg-white p-3 rounded-2xl">
              <div className="bg-slate-100 flex p-1 justify-between items-center rounded-xl">
                <NavLink
                  to={"/auth/login"}
                  className={(link) =>
                    link.isActive
                      ? "font-extrabold w-1/2 px-4 block text-center py-1 bg-white rounded  text-main"
                      : "font-extrabold w-1/2 px-4 block text-center py-1 bg-slate-100 rounded  text-slate-500"
                  }>
                  Login
                </NavLink>

                <NavLink
                  to={"/auth/signup"}
                  className={(link) =>
                    link.isActive
                      ? "font-extrabold w-1/2 px-4 block text-center py-1 bg-white rounded  text-main"
                      : "font-extrabold w-1/2 px-4 block text-center py-1 bg-slate-100 rounded  text-slate-500"
                  }>
                  Register
                </NavLink>
              </div>

              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
