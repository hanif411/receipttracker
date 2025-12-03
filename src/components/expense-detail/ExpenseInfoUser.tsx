import React from "react";
import { Card, CardContent } from "../ui/card";

function ExpenseInfoUser() {
  return (
    <div>
      <Card className="border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
        <CardContent className="p-6">
          <h3 className="font-semibold text-gray-900 mb-6 text-lg">
            Expense Details
          </h3>
          <div className="space-y-5">
            <div className="flex justify-between items-center pb-4 border-b border-gray-100">
              <div className="space-y-1">
                <span className="text-sm font-medium text-gray-600">
                  Created
                </span>
                <p className="font-medium text-gray-900">Oct 12, 2023</p>
              </div>
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
            </div>

            <div className="flex justify-between items-center pb-4 border-b border-gray-100">
              <div className="space-y-1">
                <span className="text-sm font-medium text-gray-600">
                  Last Modified
                </span>
                <p className="font-medium text-gray-900">2 hours ago</p>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div className="space-y-1">
                <span className="text-sm font-medium text-gray-600">
                  Added By
                </span>
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400"></div>
                  <p className="font-medium text-gray-900">John Doe</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default ExpenseInfoUser;
