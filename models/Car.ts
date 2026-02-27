import mongoose, { Schema } from "mongoose"

// A Schema describes the "shape" of a document in MongoDB.
// MongoDB is flexible, but Mongoose helps enforce rules (validation).
const CarSchema = new Schema(
  {
    // required: true means MongoDB will reject saving if this field is missing
    make: { type: String, required: true },
    model: { type: String, required: true },

    year: { type: Number, required: true },
    price: { type: Number, required: true },
    mileage: { type: Number, required: true },

    // enum restricts allowed values
    fuelType: {
      type: String,
      enum: ["Petrol", "Diesel", "Electric", "Hybrid"],
      required: true,
    },

    transmission: {
      type: String,
      enum: ["Manual", "Automatic"],
      required: true,
    },

    color: { type: String, required: true },

    // default means if the client doesn't send it, MongoDB sets it automatically
    inStock: { type: Boolean, default: true },

    // array of strings for features
    features: { type: [String], default: [] },
  },
  {
    // timestamps automatically adds:
    // createdAt: Date
    // updatedAt: Date
    timestamps: true,
  }
)

// In Next.js dev mode, files are re-evaluated often.
// If we call mongoose.model("Car", CarSchema) repeatedly,
// Mongoose throws: "Cannot overwrite `Car` model once compiled."
//
// So we reuse the existing model if it already exists.
export default mongoose.models.Car || mongoose.model("Car", CarSchema)