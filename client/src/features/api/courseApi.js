import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const COURSE_API = "http://localhost:8080/api/v1/course";

export const courseApi = createApi({
  reducerPath: "courseApi",
  tagTypes: ["Refetch_Creator_Course","Refetch_Lecture"],
  baseQuery: fetchBaseQuery({ baseUrl: COURSE_API, credentials: "include" }),
  endpoints: (builder) => ({
    createCourse: builder.mutation({
      query: ({ courseTitle, category }) => ({
        url: "",
        method: "POST",
        body: {
          courseTitle,
          category,
        },
      }),
      invalidatesTags: ["Refetch_Creator_Course"],
    }),
    getSearchCourses: builder.query({
      query: ({searchQuery, categories, sortByPrice})=>{
        //build query string
        let queryString = `/search?query=${encodeURIComponent(searchQuery)}`
        
        //append category 
        if(categories && categories.length > 0){
          const categoriesString = categories.map(encodeURIComponent).join(",")
          queryString +=`&categories=${categoriesString}` ;
        }

        //append sortByPrice to the query if available
        if(sortByPrice){
          queryString+= `&sortByPrice=${encodeURIComponent(sortByPrice)}`;
        }

        return {
          url:queryString,
          method:"GET"
        }
      }
    }),
    getPublishedCourse: builder.query({
      query: ()=>({
        url:"/published-course",
        method:"GET"
      })
    }),
    getCreatorCourse: builder.query({
      query: () => ({
        url: "",
        method: "GET",
      }),
      providesTags: ["Refetch_Creator_Course"],
    }),
    editCourse: builder.mutation({
      query: ({ id, data }) => ({
        url: `${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Refetch_Creator_Course"],
    }),
    getCourseById: builder.query({
      query: (courseId) => ({
        url: `/${courseId}`,
        method: "GET",
      }),
    }),
    createLecture : builder.mutation({
      query:({lectureTitle,courseId})=>({
        url:`/${courseId}/lecture`,
        method:"POST",
        body:{lectureTitle}
      }),
    }),
    getCourseLecture : builder.query({
      query:(courseId)=>({
        url:`/${courseId}/lecture`,
        method:"get",
     
      }),
      providesTags:["Refetch_Lecture"]
    }),
    editLecture : builder.mutation({
      query:({courseId,lectureId,lectureTitle,videoInfo ,isPreviewFree})=>({
        url: `${courseId}/lecture/${lectureId}`,
        method: "PUT",
        body:{lectureTitle,videoInfo ,isPreviewFree}
      }),
    }),
    removeLecture : builder.mutation({
      query:(lectureId)=>({
        url: `/lecture/${lectureId}`,
        method: "DELETE",
      }),
      invalidatesTags:["Refetch_Lecture"]
    }),
    getLectureById : builder.query({
      query:(lectureId)=>({
        url: `/lecture/${lectureId}`,
        method:"get"
      })
    }),
    publishCourse: builder.mutation({
      query:({courseId,query})=>({
        url:`/${courseId}?publish=${query}`,
        method:'PATCH'
      })
    })
  }),
});

export const {
  useCreateCourseMutation,
  useGetSearchCoursesQuery,
  useGetCreatorCourseQuery,
  useEditCourseMutation,
  useGetCourseByIdQuery,
  useCreateLectureMutation,
  useGetCourseLectureQuery,
  useEditLectureMutation,
  useRemoveLectureMutation,
  useGetLectureByIdQuery,
  usePublishCourseMutation,
  useGetPublishedCourseQuery
} = courseApi;
