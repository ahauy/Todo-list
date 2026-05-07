import React, { useState } from "react";
import { Card } from "./ui/card";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";
import {
  Calendar,
  CheckCircle2,
  Circle,
  SquarePen,
  Trash2,
} from "lucide-react";
import { Input } from "./ui/input";
import { toast } from "sonner";
import api from "@/lib/axios";

const TaskCard = ({ task, index, handleTaskChanged }) => {
  const [isEditting, setIsEditting] = useState(false);
  const [updateTaskTitle, setUpdateTaskTitle] = useState(task.title || "");

  const toggleCompletedTaskButton = async () => {
    try {
      if (task.status === "active") {
        await api.patch(`/update/${task._id}`, {
          status: "completed",
          completedAt: new Date().toISOString(),
        });

        toast.success("Chúc mừng bạn đã hoàn thành nhiệm vụ.");
      } else {
        await api.patch(`/update/${task._id}`, {
          status: "active",
          completedAt: null,
        });
        toast.warning("Bạn chưa hoàn thành nhiệm vụ!");
      }
      handleTaskChanged();
    } catch (error) {
      console.error("Có lỗi trong quá trình update task: ", error);
      toast.error("Lỗi xảy ra khi cập nhật nhiệm vụ!");
    }
  };

  const deletedTask = async () => {
    try {
      await api.delete(`/deleted/${task._id}`);
      toast.success("Xóa nhiệm vụ thành công.");
      handleTaskChanged();
    } catch (error) {
      console.error("Có lỗi trong quá trình deleted task: ", error);
      toast.error("Lỗi xảy ra khi xóa nhiệm vụ!");
    }
  };

  const updateTask = async () => {
    try {
      setIsEditting(false);
      await api.patch(`/update/${task._id}`, {
        title: updateTaskTitle,
      });
      toast.success("Cập nhật nhiệm vụ thành công.");
      handleTaskChanged();
    } catch (error) {
      console.error("Có lỗi trong quá trình update task: title ", error);
      toast.error("Lỗi xảy ra khi cập nhật nhiệm vụ!");
    }
  };

  return (
    <Card
      className={cn(
        "p-4 bg-gradient-card border-0 shadow-custom-md hover:shadow-custom-lg transition-all duration-200 animate-fade-in group",
        task.status === "complete" && "opacity-75"
      )}
      style={{
        animationDelay: `${index * 50}ms`,
      }}
    >
      <div className="flex items-center gap-4">
        {/* Nút tròn tích hoàn thành nhiệm vụ hay không ? */}
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "size-8 rounded-full transition-all duration-200",
            task.status === "completed"
              ? "text-success hover:text-success/80"
              : "text-muted-foreground hover:text-primary"
          )}
          onClick={toggleCompletedTaskButton}
        >
          {task.status === "completed" ? (
            <CheckCircle2 className="size-5"></CheckCircle2>
          ) : (
            <Circle className="size-5"></Circle>
          )}
        </Button>

        {/* Hiển thị hoặc chỉnh sửa tiêu đề */}
        <div className="flex-1 min-w-0">
          {isEditting ? (
            <Input
              placeholder="What needs to be done?"
              className="flex-1 h-12 text-base border-border/50 focus:border-primary/50 focus:ring-primary/20"
              type="text"
              defaultValue={task.title}
              onChange={(e) => setUpdateTaskTitle(e.target.value)}
              onBlur={() => {
                setIsEditting(false)
                setUpdateTaskTitle(task.title || "")
              }}
              onKeyPress={(e) => {
                if(e.key === "Enter") {
                  updateTask()
                }
              }}
            ></Input>
          ) : (
            <p
              className={cn(
                "text-base transition-all duration-200",
                task.status === "completed"
                  ? "line-through text-muted-foreground"
                  : "text-foreground"
              )}
            >
              {task.title}
            </p>
          )}
          {/* ngày tạo & ngày hoàn thành */}
          <div className="flex gap-2 items-center mt-1">
            <Calendar className="size-3 text-muted-foreground"></Calendar>
            <span className="text-xs text-muted-foreground">
              {new Date(task.createdAt).toISOString()}
            </span>
            {task.completedAt && (
              <>
                <span className="text-xs text-muted-foreground">-</span>
                <Calendar className="size-3 text-muted-foreground"></Calendar>
                <span className="text-xs text-muted-foreground">
                  {new Date(task.completedAt).toISOString()}
                </span>
              </>
            )}
          </div>
        </div>

        {/* nút chỉnh sửa và nút xóa */}
        <div className="hidden gap-2 group-hover:inline-flex animate-slide-up">
          {/* button edit */}
          <Button
            variant="ghost"
            size="icon"
            className="transition-colors size-8 text-muted-foreground hover:text-info"
            onClick={() => {
              setIsEditting(true)
              setUpdateTaskTitle(task.title || "")
            }}
          >
            <SquarePen className="size-4"></SquarePen>
          </Button>
          {/* Button deleted */}
          <Button
            variant="ghost"
            size="icon"
            className="transition-colors size-8 text-muted-foreground hover:text-destructive"
            onClick={deletedTask}
          >
            <Trash2 className="size-4"></Trash2>
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default TaskCard;
