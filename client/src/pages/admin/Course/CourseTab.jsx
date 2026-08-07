import RichTextEditor from "@/components/RichTextEditor";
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
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useEditCourseMutation, useGetCourseByIdQuery, usePublishCourseMutation } from "@/features/api/courseApi";
import { Loader2 } from "lucide-react";
import React, { use, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";

const CourseTab = () => {
    const isPublished = false;
    
    const params = useParams()
    const courseId = params.courseId;

    // Update state for fields
    const handleChange = (e) => {
        const { name, value } = e.target;
        setInput({ ...input, [name]: value });
    };

    const [input, setInput] = useState({
        courseTitle: "",
        subTitle: "",
        description: "",
        category: "",
        courseLevel: "",
        coursePrice: "",
        courseThumbnail: "",
    });

    const {data: courseByIdData ,isLoading: courseByIdLoading,refetch} = useGetCourseByIdQuery(courseId,{refetchOnMountOrArgChange:true});

    const [editCourse,{data, isLoading, isSuccess, error}] = useEditCourseMutation();

    const [previewThumbnail, setPreviewThumbnail] = useState("");

    const [publishCourse,] = usePublishCourseMutation();
    useEffect(()=>{
        if(courseByIdData?.course){
            
             const course = courseByIdData?.course;
            setInput({
                courseTitle: course.courseTitle,
                subTitle: course.subTitle,
                description: course.description,
                category: course.category,
                courseLevel: course.courseLevel,
                coursePrice: course.coursePrice,
                courseThumbnail: "",
            })
            setPreviewThumbnail(courseByIdData.courseThumbnail);
        }
    },[courseByIdData])

    const navigate = useNavigate();

    const selectCategory = (value) => {
        setInput({ ...input, category: value });
    }
    const selectCourseLevel = (value) => {
        setInput({ ...input, courseLevel: value });
    }

    const selectThumbnail = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            setInput({ ...input, courseThumbnail: file });
            const fileReader = new FileReader();
            fileReader.onloadend = () => {
                setPreviewThumbnail(fileReader.result);
            }
            fileReader.readAsDataURL(file);

        }
    }

    const updateCourseHandler = async () => {
        const formData = new FormData();
        formData.append("courseTitle", input.courseTitle);
        formData.append("subTitle", input.subTitle);
        formData.append("description", input.description);
        formData.append("category", input.category);
        formData.append("courseLevel", input.courseLevel);
        formData.append("coursePrice", input.coursePrice);
        formData.append("courseThumbnail", input.courseThumbnail);

        await editCourse({ id: courseId, data: formData });
    }

    const publishStatusHandler = async (action)=>{
        try {
            const response = await publishCourse({courseId, query:action})
            if (response?.data) {
                refetch();
                toast.success(response?.data.message);
            }
        } catch (error) {
            toast.error("Failed to publish or Unpublish Course")
        }
    }



    useEffect(() => {
        if (isSuccess) {
            toast.success( data.message||"Course updated successfully");
            navigate("/admin/course");
        }
        if (error) {
            toast.error(error.data.message || "Failed to update course");
        }
    },[isSuccess, error]);

    if (courseByIdLoading) return <Loader2 className="mr-2 h-4 w-4 animate-spin" />;


    return (
        <Card>
            <CardHeader className={"flex justify-between flex-row"}>
                <div>
                    <CardTitle>Basic Course Information</CardTitle>
                    <CardDescription>
                        Make changes to your course information here. Click on the save
                        button to save your changes.
                    </CardDescription>
                </div>
                <div className="space-x-3">
                    <Button disabled={courseByIdData?.course.lectures.length === 0} variant="outline" onClick={()=> publishStatusHandler(courseByIdData?.course.isPublished ? "false" : "true")}>
            {courseByIdData?.course.isPublished ? "Unpublished" : "Publish"}
          </Button>
                    <Button>Remove Course</Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-4 mt-5">
                    {/* Course Title */}
                    <div>
                        <Label>Course Title</Label>
                        <Input
                            type={"text"}
                            name="courseTitle"
                            placeholder="Ex. JavaScript for Beginners"
                            value={input.courseTitle}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Subtitle */}
                    <div>
                        <Label>Subtitle</Label>
                        <Input
                            type={"text"}
                            name="subTitle"
                            placeholder="Ex. Learn JavaScript from scratch in just 14 hours"
                            value={input.subTitle}
                            onChange={handleChange}
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <Label>Description</Label>
                        <RichTextEditor
                            value={input.description}
                            onChange={(val) => setInput({ ...input, description: val })}
                        />

                    </div>
                    <div className="flex items-center gap-5">
                        <div >
                            <Label>Category</Label>
                            <Select onValueChange={selectCategory}>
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
                        <div >
                            <Label>Course Level</Label>
                            <Select onValueChange={selectCourseLevel}>
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Select a course level" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectLabel>Course Level</SelectLabel>
                                        <SelectItem value="Beginner">
                                            Beginner
                                        </SelectItem>
                                        <SelectItem value="Medium">
                                            Medium
                                        </SelectItem>
                                        <SelectItem value="Advance">
                                            Advance
                                        </SelectItem>
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </div>
                        <div >
                            <Label>Course Price in (INR)</Label>
                            <Input
                                type="number"
                                name="coursePrice"
                                placeholder="Ex. 999"
                                value={input.coursePrice}
                                onChange={handleChange}
                                className="w-fit "
                            />
                        </div>

                    </div>
                    <div>
                        <Label>Course Thumbnail</Label>
                        <Input
                            type="file"
                            name="courseThumbnail"
                            accept="image/*"
                            onChange={selectThumbnail}
                            className="w-fit"
                        />
                        {
                            previewThumbnail && (
                                <img
                                    src={previewThumbnail}
                                    alt="Course Thumbnail"
                                    className="object-cover max-w-120 h-30 shadow-lg mt-3 my-3 rounded-lg"
                                />
                            )
                        }
                    </div>
                    <div>
                        <Button onClick={() => navigate("/admin/course")} variant={"outline"}>Cancel</Button>
                        <Button className="ml-3" disabled={isLoading} onClick={updateCourseHandler}>
                            {
                                isLoading ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait
                                    </>
                                ) : (
                                    "Save"
                                )
                            }
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default CourseTab;
