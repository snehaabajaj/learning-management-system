import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  // { [courseId]: { totalLectures, completedLectures, percentage, completedLectureIds } }
  courseProgressById: {},
};

const progressSlice = createSlice({
  name: "progress",
  initialState,
  reducers: {
    setCourseProgress(state, action) {
      const { courseId, data } = action.payload;
      state.courseProgressById[courseId] = data;
    },
  },
});

export const { setCourseProgress } = progressSlice.actions;
export default progressSlice.reducer;

