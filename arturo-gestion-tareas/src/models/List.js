import mongoose from "mongoose";

const ListSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "El nombre de la lista es obligatorio"],
      minlength: [2, "El nombre debe tener mínimo 2 caracteres"],
      maxlength: [30, "El nombre no puede superar 30 caracteres"],
      trim: true
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("List", ListSchema);
