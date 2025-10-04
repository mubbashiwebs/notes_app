import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';
const initialState = {
    notes: [],
    filteredNotes: [],
    currentNote: null,
    isLoading: false,
    error: null, 
    searchQuery: ''
  };
  
export const addNote = createAsyncThunk(
  'notes/addNote',
  async (noteData, { rejectWithValue }) => {
    try {
      const response = await axios.post('http://localhost:3000/api/notes/addNote', noteData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const getAllNotes = createAsyncThunk(
  'notes/getAllNotes',
  async (userId, { rejectWithValue }) => {
    console.log(userId)
    try {
      const response = await axios.get(`http://localhost:3000/api/notes/getAllNotes/${userId}`);
      return response.data;
    } catch (error) {
      console.log(error)
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const getSingleNote = createAsyncThunk(
  'notes/getSingleNote',
  async ({ id, userId }, { rejectWithValue }) => {
    console.log(id , userId)
    try {
      const response = await axios.get(`http://localhost:3000/api/notes/getSingleNote/${userId}/${id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const updateNote = createAsyncThunk(
  'notes/updateNote',
  async ({ id, userId, noteData }, { rejectWithValue }) => {
    try {
      const response = await axios.put(`http://localhost:3000/api/notes/updateNote/${userId}/${id}`, noteData);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

export const deleteNote = createAsyncThunk(
  'notes/deleteNote',
  async ({ id, userId }, { rejectWithValue }) => {
    try {
      const response = await axios.delete(`http://localhost:3000/api/notes/deleteNote/${userId}/${id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data.message);
    }
  }
);

const notesSlice = createSlice({
  name: 'notes',
  initialState,
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      state.filteredNotes = state.notes.filter(note =>
        note.title.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
        note.description.toLowerCase().includes(state.searchQuery.toLowerCase())
      );
    },
    setSorting: (state, action) => {
      const sortedData = state.filteredNotes.sort((a, b) => {
        if (action.payload === 'A to Z') {
          return a.title.localeCompare(b.title);
        } else if (action.payload === 'Z to A') {
          return b.title.localeCompare(a.title);
        }
        return 0; // Handle other cases or default to no sorting
      });
    
      // state.filteredNotes = [...state.filteredNotes]; // Create a copy
      state.filteredNotes = sortedData;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addNote.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(addNote.fulfilled, (state, action) => {
        state.isLoading = false;
        state.notes.push(action.payload.note);
        state.filteredNotes.push(action.payload.note);
        state.error = null;
      })
      .addCase(addNote.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(getAllNotes.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAllNotes.fulfilled, (state, action) => {
        state.isLoading = false;
        state.notes = action.payload.notes;
        state.filteredNotes = action.payload.notes;
        state.error = null;
      })
      .addCase(getAllNotes.rejected, (state, action) => {
        state.isLoading = false;
        state.filteredNotes = []
        state.error = action.payload;
      })
      .addCase(getSingleNote.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getSingleNote.fulfilled, (state, action) => {
        state.isLoading = false;
        state.currentNote = action.payload.note;
        state.error = null;
      })
      .addCase(getSingleNote.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(updateNote.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateNote.fulfilled, (state, action) => {
        state.isLoading = false;
        state.notes = state.notes.map(note =>
          note._id === action.payload.note._id ? action.payload.note : note
        );
        state.filteredNotes = state.filteredNotes.map(note =>
          note._id === action.payload.note._id ? action.payload.note : note
        );
        state.error = null;
        state.currentNote=null
      })
      .addCase(updateNote.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(deleteNote.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteNote.fulfilled, (state, action) => {
        state.isLoading = false;
        state.notes = state.notes.filter(note => note._id !== action.payload.note._id);
        state.filteredNotes = state.filteredNotes.filter(note => note._id !== action.payload.note._id);
        state.error = null;
      })
      .addCase(deleteNote.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { setSearchQuery , setSorting } = notesSlice.actions;
export default notesSlice.reducer;
