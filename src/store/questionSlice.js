import { questionService } from "@/services/questionService";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchQuestions = createAsyncThunk(
  "questions/fetchQuestions",
  async () => {
    const response = await questionService.getAllQuestions();
    return response.data;
  }
);

export const createQuestion = createAsyncThunk(
  "questions/createQuestion",
  async (questionData) => {
    const response = await questionService.createQuestion(questionData);
    return response.data;
  }
);

export const updateQuestion = createAsyncThunk(
  "questions/updateQuestion",
  async ({ id, questionData }) => {
    const response = await questionService.updateQuestion(id, questionData);
    return response.data;
  }
);

export const deleteQuestion = createAsyncThunk(
  "questions/deleteQuestion",
  async (id) => {
    await questionService.deleteQuestion(id);
    return id;
  }
);

const questionSlice = createSlice({
  name: "questions",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchQuestions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchQuestions.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })

      .addCase(fetchQuestions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(createQuestion.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(createQuestion.fulfilled, (state, action) => {
        state.loading = false;
        state.items.push(action.payload);
      })
      .addCase(createQuestion.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(updateQuestion.fulfilled, (state, action) => {
        const index = state.items.findIndex((q) => q.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })

      .addCase(deleteQuestion.fulfilled, (state, action) => {
        state.items = state.items.filter((q) => q.id !== action.payload);
      });
  },
});

export const { clearError } = questionSlice.actions;
export default questionSlice.reducer;
