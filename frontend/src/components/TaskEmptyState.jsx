import { Circle } from "lucide-react";
import React from "react";
import { Card } from "./ui/card";

const TaskEmptyState = ({ filter }) => {
  return (
    <Card className="p-8 text-center border-0 bg-gradient-card shadow-custom-md">
      <div className="space-y-3">
        <Circle className="font-medium text-foreground mx-auto size-15"></Circle>

        <div>
          <h3 className="font-medium text-foreground">
            {filter === "active"
              ? "No tasks are currently being performed."
              : filter === "completed"
              ? "None of the tasks were completed."
              : "No tasks assigned yet."}
          </h3>

          <p className="text-sm text-muted-foreground">
            {filter === "all"
              ? "Add your first task to get started!"
              : `Switch to "all" to see the tasks. ${
                  filter === "active" ? "completed." : "active."
                }`}
          </p>
        </div>
      </div>
    </Card>
  );
};

export default TaskEmptyState;
