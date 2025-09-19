import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchTrendingMovies } from "./moviesAPI";

export const getTrendingMovies = createAsyncThunk(
     'movies/getTrendingMovies',
    async (page=1 , thunkAPI)=>{
        try{
            const data =await fetchTrendingMovies(page)
            console.log("api responsce" , data);
            return data.results
        } catch(error){
            console.log("api error " , error)
            return thunkAPI.rejectWithValue(error.message)
        }
    }
)

const initialState ={
    movies:[],
    loading :false,
    error :null,
}

const moviesSlice = createSlice({
    name:"movies",
    initialState,
    reducers:{
        clearMovie:(state)=>{state.movies=[]},
    },
    extraReducers: (builder)=>{
        builder

        .addCase(getTrendingMovies.pending , (state)=>{
            state.loading = true
            state.error= null
        })

        .addCase(getTrendingMovies.fulfilled , (state, action)=>{
            state.loading = false
            state.movies = action.payload
        })

        .addCase(getTrendingMovies.rejected,(state, action)=>{
            state.loading = false
            state.error = action.payload || 'Something want wrong'
        })
    }
})

export const {clearMovie} =moviesSlice.actions
export default moviesSlice.reducer