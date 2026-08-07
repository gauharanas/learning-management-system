import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import React, { use, useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Navigate, useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { useCreateCourseMutation } from "@/features/api/courseApi";
import { toast } from "sonner";

const AddCourse = () => {
  const [courseTitle, setCourseTitle] = useState("");
  const [category, setCategory] = useState("");
  const navigate = useNavigate();

  const [createCourse,{data, isLoading, error, isSuccess}] = useCreateCourseMutation();
   
  const getSelectedCategory = (value) => {
    setCategory(value);
  }
  const createCourseHandler = async () => {
    if (!courseTitle || !category) {
      toast.error("Both course title and category are required.");
      return;
    }
  
    try {
      console.log("Submitting:", { courseTitle, category });

      await createCourse({ courseTitle, category }).unwrap();
    } catch (err) {
      toast.error(err?.data?.message || "Something went wrong");
    }
  };
  

  //for displaying success and error messages
  useEffect(() => {
    if(isSuccess){
      toast.success(data?.message || "Course created successfully!");
      navigate("/admin/course");
    }
  },[isSuccess, error])

  return (
    <div className="flex-1 mx-10 mt-20 ">
      <div className="mb-4">
        <h1 className="text-2xl font-bold">
          Lets add courses, add some basic course for your new course.{" "}
        </h1>
        <p className="text-sm">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit,
          doloremque!
        </p>
      </div>
      <div className="space-y-4">
        <div className="grid grid-cols-1 items-center gap-4 mt-4">
          <Label>Title</Label>
          <Input
            type={"text"}
            name="courseTitle"
            value={courseTitle}
            onChange={(e) => setCourseTitle(e.target.value)}  
            placeholder="Your course name"
            className={"w-[400px]"}
          />
        </div>
        <div className="grid grid-cols-1 items-center gap-4 mt-8">
          <Label>Category</Label>
          <Select onValueChange={getSelectedCategory}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Category</SelectLabel>
                <SelectItem value="Frontend Development">Frontend Development</SelectItem>
                <SelectItem value="Backend Development">Backend Development</SelectItem>
                <SelectItem value="Fullstack Development">Fullstack Development</SelectItem>
                <SelectItem value="MERN Stack Development">MERN Stack Development</SelectItem>
                <SelectItem value="Javascript">Javascript</SelectItem>
                <SelectItem value="Python">Python</SelectItem>
                <SelectItem value="Docker">Docker</SelectItem>
                <SelectItem value="MongoDB">MongoDB</SelectItem>
                <SelectItem value="HTML">HTML</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-4">
          <Button variant={"outline"} onClick={()=> navigate("/admin/course")}>Back</Button>
          <Button disabled={isLoading} onClick={createCourseHandler}>
            {
              isLoading ? (
                <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin"/>Please wait
                </>
                
              ) : (
                "Create"
              )
            }
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AddCourse;
