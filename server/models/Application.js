
import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema(
    {
        company: {
            type: String,
            required: true,
            trim: true
        },
        role: {
            type: String,
            required: true,
            trim: true
        },
        status: {
            type: String,
            enum: [
                "Applied",
                "Assessment",
                "Interview",
                "Offer",
                "Rejected"
            ],
            default: "Applied"
        },
        appliedDate: {
            type: Date,
            default: Date.now
        },
        notes: {
            type: String,
            trim: true,
            default: ""
        }
    },
    { timestamps: true }
);

const Application = mongoose.model("Application", applicationSchema);

export default Application;
