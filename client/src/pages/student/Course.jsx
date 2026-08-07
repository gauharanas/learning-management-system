import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from "@/components/ui/badge"

import React from 'react'
import { Link } from "react-router-dom";

const Course = ({ course }) => {
  return (

    <Link to={`/course-detail/${course._id}`}>
      <Card className="overflow-hidden rounded-lg dark:bg-gray-800 bg-white shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 ease-in-out p-0">
        <img
          src={course.courseThumbnail}
          alt={course.courseTitle}
          className="w-full h-36 object-cover"
        />
        <CardContent className="px-4 pb-4 space-y-3">
          <h1 className="hover:underline font-bold text-lg truncate">{course.courseTitle}</h1>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-3">
              <Avatar className="w-8 h-8">
                <AvatarImage
                  src={course.creator?.photoUrl || "https://github.com/shadcn.png"}
                  alt="@shadcn"
                />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <h1 className="font-medium text-sm">{course.creator?.name}</h1>
            </div>
            <Badge className="bg-blue-600 text-white px-2 py-1 text-xs rounded-full" variant="outline" size="sm">
              {course.courseLevel}
            </Badge>
          </div>
          <div className="text-lg font-bold">
            <span>{course.coursePrice}</span>
          </div>
        </CardContent>
      </Card>
    </Link>

  )
}

export default Course ;