import Note from "../models/Note.js";
import mongoose from "mongoose";

export async function getAllNotes(req, res) {
  //get the data
  try {
    const notes = await Note.find().sort({ createdAt: -1 });
    res.status(200).json(notes);
  } catch (error) {
    console.log("error in getnotes method", error);
    res.status(500).json("Failed to fetch the notes");
  }
}

export async function getNoteById(req, res) {
  //get the given note data
  try {
    const noteId = req.params.id;
    if (!mongoose.isValidObjectId(noteId))
      return res.status(400).json({ message: "Wrong ID" });
    const givenNote = await Note.findById(noteId);
    if (!givenNote)
      return res
        .status(404)
        .json({ message: "Note with given id is not found" });
    res.status(200).json(givenNote);
  } catch (error) {
    console.log("error in getNoteById method", error);
    res.status(500).json("Failed to fetch the note");
  }
}

export async function createNote(req, res) {
  //code for creating a note
  try {
    const { title, content } = req.body;
    const note = new Note({ title, content });
    const savedNote = await note.save();
    res.status(201).json(savedNote);
  } catch (error) {
    console.log("error in createNote method", error);
    res.status(500).json("Failed to create the note");
  }
}

export async function updateNote(req, res) {
  //code for updating a note
  try {
    const noteId = req.params.id;
    const { title, content } = req.body;
    if (!mongoose.isValidObjectId(noteId))
      return res.status(400).json({ message: "Wrong ID" });
    const updatedNote = await Note.findByIdAndUpdate(
      noteId,
      { title, content },
      {
        new: true,
        runValidators: true,
      },
    );
    if (!updatedNote)
      return res
        .status(404)
        .json({ message: "Note with given id is not found" });
    res.json(updatedNote);
  } catch (error) {
    console.log("error in updateNote method", error);
    res.status(500).json("Failed to update the note");
  }
}

export async function deleteNote(req, res) {
  //code for note removal
  try {
    const noteId = req.params.id;
    if (!mongoose.isValidObjectId(noteId))
      return res.status(400).json({ message: "Wrong ID" });
    const deletedNote = await Note.findByIdAndDelete(noteId);
    if (!deletedNote)
      return res
        .status(404)
        .json({ message: "Note with given id is not found" });
    res.json({ message: "The note is deleted successfully" });
  } catch (error) {
    console.log("error in deleteNote method", error);
    res.status(500).json("Failed to delete the note");
  }
}
