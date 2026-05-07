import React, { Fragment, useEffect, useState } from "react";
import Header from "@/components/Header";
import AddTask from "@/components/AddTask";
import StatsAndFilters from "@/components/StatsAndFilters";
import TaskList from "@/components/TaskList";
import TaskListPagination from "@/components/TaskListPagination";
import DateTimeFilter from "@/components/DateTimeFilter";
import Footer from "@/components/Footer";
import api from "@/lib/axios";
import { toast } from "sonner";

const HomePage = () => {
  const [tasksBuffer, setTasksBuffer] = useState([]);
  const [activeTasksCount, setActiveTasksCount] = useState(0);
  const [completedTasksCount, setCompletedTasksCount] = useState(0);
  const [filter, setFilter] = useState("all");

  const fetchTasks = async () => {
    try {
      const res = await api.get("/");
      setTasksBuffer(res.data.tasks);
      setActiveTasksCount(res.data.activeCount);
      setCompletedTasksCount(res.data.completedCount);
    } catch (error) {
      console.error("Lỗi khi truy xuất tasks: ", error);
      toast.error("Lỗi khi truy cập dữ liệu!");
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchTasks();
  }, []);

  const handleTaskChanged = () => {
    fetchTasks();
  };

  return (
    <Fragment>
      <div className="min-h-screen w-full bg-white relative">
        {/*  Diagonal Cross Grid Background */}
        <div
          className="absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(125% 125% at 50% 90%, #fff 40%, #6366f1 100%)",
          }}
        />
        <div className="container pt-8 mx-auto relative z-10">
          <div className="w-full max-w-2xl p-6 mx-auto space-y-6">
            {/* Đầu trang */}
            <Header></Header>
            {/* Tạo nhiệm vụ */}
            <AddTask handleTaskChanged={handleTaskChanged}></AddTask>
            {/* Thống kê và bộ lọc */}
            <StatsAndFilters
              activeTaskCount={activeTasksCount}
              completedTaskCount={completedTasksCount}
              setFilter={setFilter}
              filter={filter}
            ></StatsAndFilters>
            {/* Danh sách nhiệm vụ */}
            <TaskList
              filteredTasks={tasksBuffer}
              filter={"all"}
              handleTaskChanged={handleTaskChanged}
            ></TaskList>
            {/* Phân trang và lọc theo date */}
            <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
              <TaskListPagination></TaskListPagination>
              <DateTimeFilter></DateTimeFilter>
            </div>
            {/* Chân trang */}
            <Footer></Footer>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default HomePage;
