import React, { Fragment, useState } from "react";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import api from "@/lib/axios";

const AddTask = ({ handleTaskChanged }) => {
  const [ newTaskTitle, setNewTaskTitle ] = useState("")

  const addTask = async ()=> {
    if(newTaskTitle.trim()) {
      try {
        await api.post("/create", {
          title: newTaskTitle,
        })
        toast.success("Bạn đã thêm một nhiệm vụ mới.")
        setNewTaskTitle("")
        handleTaskChanged()
      } catch (error) {
        console.error("Lỗi trong quá trình tạo mới task: ", error)
        toast.error("Xảy ra lỗi trong quá trình tạo mới công việc!")
      }
    } else {
      toast.warning("Bạn hãy nhập nội dung cho công việc!")
    }
  }

  const handleKeyPress = (e) => {
    if(e.key === "Enter") {
      addTask()
    }
  }

  return (
    <Fragment>
      <Card className="p-6 border-0 bg-gradient-card shadow-custom-lg">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Input
            type="text"
            placeholder="What needs to be done ?"
            className="h-12 text-base bg-slate-50 sm:flex-1 border-border/50 focus:border-primary/50 focus:ring-primary"
            onChange={(e) => {setNewTaskTitle(e.target.value)}}
            onKeyPress={handleKeyPress}
            value={newTaskTitle}
          ></Input>
          <Button variant="gradient" size="xl" className="px-6" onClick={addTask} disabled={!newTaskTitle.trim()}>
            <Plus className="size-5"></Plus>
            Add
          </Button>
        </div>
      </Card>
    </Fragment>
  );
};

export default AddTask;
