// The seven numbered assignment comments are in notes.ts.
import { Admin, NoteBook, Storage, User } from "./notes.ts";

const author = new User(1, "Mona", "mona@example.com", "user-demo", "01000000001", 24);
const admin = new Admin(2, "Omar", "omar@example.com", "admin-demo", "01000000002", 30);

const notebook = new NoteBook("Study");
author.addNotebook(notebook);
author.addNotebook(new NoteBook("Personal"));

author.displayInfo();
console.log("Notebook count:", author.getNotebooks().length);

const note = notebook.addNote(
  "TypeScript notes",
  "Practice classes, inheritance, and object relationships in TypeScript.",
  author,
);
console.log("Preview:", note.preview());
console.log("Author:", note.author.name);

admin.deleteNote(notebook, note.id);
console.log("Remaining notes:", notebook.getNotes().length);

const tags = new Storage<string>();
tags.addItem("study");
tags.addItem("draft");
tags.removeItem("draft");
console.log("Stored tags:", tags.getAllItems());
