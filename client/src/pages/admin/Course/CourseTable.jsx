import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useGetCreatorCourseQuery } from "@/features/api/courseApi";
import { Edit } from "lucide-react";
import React from "react";
import { useNavigate } from "react-router-dom";

const CourseTable = () => {
  const { data, isLoading, isError } = useGetCreatorCourseQuery();
  const navigate = useNavigate();

  if (isLoading) return <h1 className="text-center mt-10 text-lg">Loading...</h1>;
  if (isError || !data?.courses)
    return <h1 className="text-center mt-10 text-red-500">Failed to load courses.</h1>;

  return (
    <div className="p-6 sm:mt-8 lg:mt-8 mt-15">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Your Courses</h2>
        <Button onClick={() => navigate(`create`)}>Create New Course</Button>
      </div>
      <div className="rounded-md border overflow-hidden">
        <Table>
          <TableCaption className="text-muted-foreground">
            A list of your recent courses.
          </TableCaption>
          <TableHeader>
            <TableRow className="">
              <TableHead className="w-[120px]">Price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Title</TableHead>
              <TableHead className="text-right pr-6">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.courses.length > 0 ? (
              data.courses.map((course, index) => (
                <TableRow
                  key={course._id}
                  className={index % 2 === 0 ? "" : "bg-gray-50"}
                >
                  <TableCell className="font-medium">
                    {course?.coursePrice ? `₹${course.coursePrice}` : "NA"}
                  </TableCell>
                  <TableCell>
                    <Badge variant={course.isPublished ? "default" : "outline"}>
                      {course.isPublished ? "Published" : "Draft"}
                    </Badge>
                  </TableCell>
                  <TableCell>{course.courseTitle}</TableCell>
                  <TableCell className="text-right pr-6">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => navigate(`${course._id}`)}
                    >
                      <Edit className="w-4 h-4 mr-1" />
                      Edit
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-6">
                  No courses available.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default CourseTable;
