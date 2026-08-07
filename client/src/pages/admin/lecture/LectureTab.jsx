import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/Input";
import { Label } from "@/components/ui/Label";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import {
  useEditLectureMutation,
  useGetLectureByIdQuery,
  useRemoveLectureMutation,
} from "@/features/api/courseApi";
import axios from "axios";
import { Loader2 } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

const MEDIA_API = "http://localhost:8080/api/v1/media";

const LectureTab = () => {
  const [lectureTitle, setLectureTitle] = useState("");
  const [uploadVideoInfo, setUploadVideoInfo] = useState(null);
  const [isPreviewFree, setIsPreviewFree] = useState(false);
  const [mediaProgress, setMediaProgress] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [buttonDisabled, setButtonDisabled] = useState(false);

  const params = useParams();
  const courseId = params.courseId;
  const lectureId = params.lectureId;

   const {data:lectureData} = useGetLectureByIdQuery(lectureId);
  const lecture = lectureData?.lecture;

  useEffect(()=>{
    if(lecture){
      setLectureTitle(lecture?.lectureTitle)
      setIsPreviewFree(lecture?.isPreviewFree)  
      setUploadVideoInfo(lecture?.videoInfo)
    }},[lecture])


  const [editLecture, { data, isLoading, error, isSuccess }] =
    useEditLectureMutation();
  const [
    removeLecture,
    { data: removeData, isLoading: removeLoading, isSuccess: removeSuccess },
  ] = useRemoveLectureMutation();

 
  const navigate = useNavigate();

  // const fileChangeHandler = async (e) => {
  //   const file = e.target.files[0];
  //   if (!file) return;

  //   const formData = new FormData();
  //   formData.append("file", file);

  //   setMediaProgress(true);
  //   setUploadProgress(0);

  //   try {
  //     // Fake progress during backend processing
  //     const interval = setInterval(() => {
  //       setUploadProgress((prev) => {
  //         if (prev >= 90) {
  //           clearInterval(interval);
  //           return prev;
  //         }
  //         return prev + 3;
  //       });
  //     }, 200);

  //     const res = await axios.post(`${MEDIA_API}/upload-video`, formData);

  //     clearInterval(interval);
  //     setUploadProgress(100);

  //     if (res.data.success) {
  //       setUploadVideoInfo({
  //         videoUrl: res.data.data.url,
  //         publicId: res.data.data.public_id,
  //       });
  //       setButtonDisabled(false);

  //       toast.success(res.data.message);
  //     }
  //   } catch (error) {
  //     toast.error("Failed to upload video");
  //     console.error(error);
  //   } finally {
  //     setMediaProgress(false);
  //   }
  // };

  const fileChangeHandler = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const formData = new FormData();
  formData.append("file", file);

  setMediaProgress(true);
  setUploadProgress(0);

  try {
    const res = await axios.post(`${MEDIA_API}/upload-video`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
      onUploadProgress: (progressEvent) => {
        const percentCompleted = Math.round(
          (progressEvent.loaded * 100) / progressEvent.total
        );
        setUploadProgress(percentCompleted);
      },
    });

    if (res.data.success) {
      setUploadVideoInfo({
        videoUrl: res.data.data.url,
        publicId: res.data.data.public_id,
      });
      setButtonDisabled(false);
      toast.success(res.data.message);
    }
  } catch (error) {
    toast.error("Failed to upload video");
    console.error(error);
  } finally {
    setMediaProgress(false);
  }
};

  const editLectureHandler = async () => {
    if (!uploadVideoInfo?.videoUrl || !uploadVideoInfo?.publicId ) {
      toast.error("Missing video info");
      return;
    }
    await editLecture({
      courseId,
      lectureId,
      lectureTitle,
      videoInfo: {
        videoUrl: uploadVideoInfo?.videoUrl,
        publicId: uploadVideoInfo?.publicId,
      },
      isPreviewFree,
    });
  };

  const removeLectureHandler = async () => {
    await removeLecture(lectureId);
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success(data?.message || "Lecture updated successfully");
      setLectureTitle("");
      setUploadVideoInfo(null);
      setButtonDisabled(true);
    }
    if (error) {
      toast.error(error?.data?.message || "Failed to update lecture");
    }
  }, [isSuccess, error]);

  useEffect(() => {
    if (removeSuccess) {
      toast.success(removeData?.message || "Lecture deleted successully");
      navigate(`/admin/course/${courseId}/lecture`);
    }
  }, [removeSuccess]);

  return (
    <Card>
      <CardHeader className="flex justify-between">
        <div>
          <CardTitle>Edit Lecture</CardTitle>
          <CardDescription>
            Make changes and click save button when done.
          </CardDescription>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="destructive"
            className="bg-red-500 text-[#fffffff1] hover:bg-red-600"
            onClick={removeLectureHandler}
            disabled={removeLoading}
          >
            {removeLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please Wait
              </>
            ) : (
              "Remove Lecture"
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="grid gap-3">
        <div>
          <Label>Title</Label>
          <Input
            type="text"
            placeholder="Ex. Introduction to JavaScript"
            value={lectureTitle}
            onChange={(e) => setLectureTitle(e.target.value)}
          />
        </div>
        <div>
          <Label>
            Video <span className="text-red-500 font-bold">*</span>
          </Label>
          <Input
            type="file"
            accept="video/*"
            className="w-fit"
            onChange={fileChangeHandler}
            disabled={mediaProgress}
          />
        </div>
        <div className="flex items-center space-x-2 my-2">
          <Switch
            id="preview"
            checked={isPreviewFree}
            onCheckedChange={setIsPreviewFree}
          />
          <Label htmlFor="preview">Is preview FREE?</Label>
        </div>
        <div>
          {mediaProgress && (
            <div className="my-4">
              <Progress value={uploadProgress} />
              <p>{uploadProgress}% uploaded</p>
            </div>
          )}
        </div>
        <div className="mt-3">
          <Button
            disabled={buttonDisabled}
            onClick={editLectureHandler}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Please wait
              </>
            ) : (
              "Update Lecture"
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default LectureTab;
