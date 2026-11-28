// Task 1 - User stores account details, validates age, and prints profile information.
export class User {
  public readonly id: number;
  public readonly name: string;
  public readonly email: string;
  private readonly password: string;
  protected readonly phone: string;
  public readonly age: number;
  private readonly notebooks: NoteBook[] = [];

  constructor(
    id: number,
    name: string,
    email: string,
    password: string,
    phone: string,
    age: number,
  ) {
    if (!Number.isFinite(age) || age < 18 || age > 60) {
      throw new RangeError("Age must be between 18 and 60.");
    }

    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
    this.phone = phone;
    this.age = age;
  }

  displayInfo(): void {
    console.log(`User #${this.id}: ${this.name} (${this.age})`);
    console.log(`Email: ${this.email}`);
    console.log(`Phone: ${this.phone}`);
  }

  // Task 5 - Aggregation lets a user keep several independently created notebooks.
  addNotebook(notebook: NoteBook): void {
    if (!this.notebooks.includes(notebook)) {
      this.notebooks.push(notebook);
    }
  }

  getNotebooks(): readonly NoteBook[] {
    return [...this.notebooks];
  }
}

// Task 2 - Admin inherits from User and can delete notes from a notebook.
export class Admin extends User {
  deleteNote(notebook: NoteBook, noteId: number): boolean {
    return notebook.removeNote(noteId);
  }
}

// Task 3 - Note stores a title and content and provides a short preview.
export class Note {
  public id: number;
  public title: string;
  public content: string;
  // Task 6 - Association links each note to the user who wrote it.
  public author: User;
  public userId: number;

  constructor(id: number, title: string, content: string, author: User) {
    this.id = id;
    this.title = title;
    this.content = content;
    this.author = author;
    this.userId = author.id;
  }

  preview(): string {
    const maxLength = 40;

    if (this.content.length > maxLength) {
      return this.content.slice(0, maxLength - 3) + "...";
    }

    return this.content;
  }
}

// Task 4 - Composition means a notebook creates and owns its notes.
export class NoteBook {
  public readonly name: string;
  private readonly notes: Note[] = [];
  private nextNoteId = 1;

  constructor(name: string) {
    this.name = name;
  }

  addNote(title: string, content: string, author: User): Note {
    const note = new Note(this.nextNoteId, title, content, author);
    this.notes.push(note);
    this.nextNoteId++;
    return note;
  }

  removeNote(id: number): boolean {
    const index = this.notes.findIndex((note) => note.id === id);
    if (index === -1) {
      return false;
    }

    this.notes.splice(index, 1);
    return true;
  }

  getNotes(): readonly Note[] {
    return [...this.notes];
  }
}

// Task 7 - Generic storage can add, remove, and list items of any chosen type.
export class Storage<T> {
  private readonly items: T[] = [];

  addItem(item: T): void {
    this.items.push(item);
  }

  removeItem(item: T): boolean {
    const index = this.items.findIndex((storedItem) =>
      Object.is(storedItem, item),
    );
    if (index === -1) {
      return false;
    }

    this.items.splice(index, 1);
    return true;
  }

  getAllItems(): readonly T[] {
    return [...this.items];
  }
}
