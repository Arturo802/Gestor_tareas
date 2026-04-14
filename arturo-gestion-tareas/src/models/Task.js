import mongoose from "mongoose";

const TaskSchema = new mongoose.Schema(
  {
    listId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "List",
      required: [true, "La lista es obligatoria"]
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "El usuario es obligatorio"]
    },
    text: {
      type: String,
      required: [true, "El texto es obligatorio"],
      minlength: [3, "El texto debe tener al menos 3 caracteres"],
      maxlength: [120, "El texto no puede superar 120 caracteres"],
      trim: true
    },
    completed: {
      type: Boolean,
      default: false
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium"
    },
    reminderAt: {
      type: Date,
      default: null
    },
    reminderSent: {
      type: Boolean,
      default: false
    },
    createdFrom: {
      type: String,
      required: [true, "El origen de creación es obligatorio"],
      enum: ["web-react"]
    }
  },
  { timestamps: true }
);

export default mongoose.model("Task", TaskSchema);
