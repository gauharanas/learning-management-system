import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import {
  useCreateLectureMutation,
  useGetCourseLectureQuery,
} from "@/features/api/courseApi";
import { Loader2 } from "lucide-react";
import React, { use, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import Lecture from "./Lecture";

const CreateLecture = () => {
  const [lectureTitle, setLectureTitle] = useState("");
  const params = useParams();
  const courseId = params.courseId;
  // const isLoading = false;
  const navigate = useNavigate();

  const [createLecture, { data, isLoading, isSuccess, error }] =
    useCreateLectureMutation();

  const {
    data: lectureData,
    isLoading: lectureIsLoading,
    isError: lectureError,
    refetch
  } = useGetCourseLectureQuery(courseId);

  const createLectureHandler = async () => {
    await createLecture({ lectureTitle, courseId });
  };

  useEffect(() => {
    if (isSuccess) {
      refetch();
      toast.success(data?.message || "Lecture created successfully");
      setLectureTitle("");
      
    }
    if (error) {
      toast.error(error?.data?.message || "Failed to create lecture");
    }
  }, [data, isLoading, error, isSuccess]);

  console.log(lectureData);

  return (
    <div className="flex-1 mx-10 mt-20 ">
      <div className="mb-4">
        <h1 className="text-2xl font-bold">
          Add your lecture for this course, add some basic details for your
          lectures.{" "}
        </h1>
        <p className="text-sm">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit,
        </p>
      </div>
      <div className="space-y-4">
        <div className="grid grid-cols-1 items-center gap-4 mt-4">
          <Label>Title</Label>
          <Input
            type={"text"}
            name="courseTitle"
            value={lectureTitle}
            onChange={(e) => setLectureTitle(e.target.value)}
            placeholder="Your title name"
            className={"w-[400px]"}
          />
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant={"outline"}
            onClick={() => navigate(`/admin/course/${courseId}`)}
          >
            Back to course
          </Button>
          <Button disabled={isLoading} onClick={createLectureHandler}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait
              </>
            ) : (
              "Create Lecture"
            )}
          </Button>
        </div>
        <div className="mt-10">
          {lectureIsLoading ? (
            <p>Loading lectures...</p>
          ) : lectureError ? (
            <p>Failed to load lectures</p>
          ) : lectureData?.lectures?.length === 0 ? (
            <p>No lectures available</p>
          ) : (
            lectureData.lectures.map((lecture, index) => (<Lecture key={lecture._id} lecture={lecture} index={index} courseId={courseId} />))
          )}
        </div>
      </div>
    </div>
  );
};

export default CreateLecture;
