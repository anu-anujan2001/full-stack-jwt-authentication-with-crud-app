import {createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import goalService from "./goalService";





const initialState = {
    goals: [],
    isError: false,
    isSuccess: false,
    isLoading: false,
    message: ""
};


// Create new goal
export const createGoal = createAsyncThunk(
    "goals/create",
    async (goalData, thunkAPI) => {
        try {
            const token = thunkAPI.getState().auth.user.token;
            return await goalService.createGoal(goalData, token);
        } catch (error) {
            const message = error.response?.data?.message || error.message;
            return thunkAPI.rejectWithValue(message);
        }
    }
);

// Get user goals
export const getGoals = createAsyncThunk(
    "goals/getAll",
    async (_, thunkAPI) => {
        try {
            const token = thunkAPI.getState().auth.user.token;
            return await goalService.getGoals(token);
        } catch (error) {
            const message = error.response?.data?.message || error.message;
            return thunkAPI.rejectWithValue(message);
        }
    }
);

// Delete user goal
export const deleteGoal = createAsyncThunk(
    "goals/delete",
    async (id, thunkAPI) => {
        try {
            const token = thunkAPI.getState().auth.user.token;
            return await goalService.deleteGoal(id, token);
        } catch (error) {
            const message = error.response?.data?.message || error.message;
            return thunkAPI.rejectWithValue(message);
        }
    }
);

//update user goal
export const updateGoal = createAsyncThunk(
    "goals/update",
    async (goalData, thunkAPI) => {
        try {
            const token = thunkAPI.getState().auth.user.token;
            return await goalService.updateGoal(goalData, token);
        } catch (error) {
            const message = error.response?.data?.message || error.message;
            return thunkAPI.rejectWithValue(message);
        }
    }
);


export const goalSlice = createSlice({
    name: "goal",
    initialState,
    reducers: {
        reset: (state) => {
            state.isError = false;
            state.isSuccess = false;
            state.isLoading = false;
            state.message = "";
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(createGoal.pending, (state) => {
                state.isLoading = true;
                state.isError = false;
                state.isSuccess = false;
                state.message = " ";

            })
            .addCase(createGoal.fulfilled, (state, action) => {
                state.isSuccess = true;
                state.goals.push(action.payload);
                state.isLoading = false;
            })
            .addCase(createGoal.rejected, (state, action) => {
                state.isError = true;
                state.isSuccess = false;
                state.message = action.payload;
                state.isLoading = false;
            })
            .addCase(getGoals.pending, (state) => {
                state.isError = false;
                state.isSuccess = false;
                state.message = "";
                state.isLoading = true;
            })
            .addCase(getGoals.fulfilled, (state, action) => {
                state.isError = false;
                state.isSuccess = true;
                state.message = "Goals fetched successfully";
                state.goals = action.payload;
                state.isLoading = false;
            })
            .addCase(getGoals.rejected, (state, action) => {
                state.isError = true;
                state.isSuccess = false;
                state.message = action.payload;
                state.isLoading = false;
            })
            .addCase(deleteGoal.pending, (state) => {
                state.isError = false;
                state.isSuccess = false;
                state.message = "";
                state.isLoading = true;
            })
            .addCase(deleteGoal.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.message = action.payload.message;
                state.goals = state.goals.filter(
                    (goal) => goal._id !== action.payload.id
                );
            })
            .addCase(deleteGoal.rejected, (state, action) => {
                state.isError = true;
                state.isSuccess = false;
                state.message = action.payload;
                state.isLoading = false;
            })
            .addCase(updateGoal.pending, (state) => {
                state.isError = false;
                state.isSuccess = false;
                state.message = "";
                state.isLoading = true;
            })
            .addCase(updateGoal.fulfilled, (state, action) => {
                state.isError = false;
                state.isSuccess = true;
                state.message = "Goal updated successfully";
                state.goals = state.goals.map((goal) => (goal._id === action.payload._id ? action.payload : goal));
                state.isLoading = false;
            })
            .addCase(updateGoal.rejected, (state, action) => {
                state.isError = true;
                state.isSuccess = false;
                state.message = action.payload;
                state.isLoading = false;
            })

    }
});


export const { reset } = goalSlice.actions;

export default goalSlice.reducer;

