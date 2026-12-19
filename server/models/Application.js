
import mongoose from "mongoose";

export const APPLICATION_STATUSES = [
    "Applied",
    "Assessment",
    "Interview",
    "Offer",
    "Rejected"
];

export const APPLICATION_FIELD_LIMITS = {
    company: 120,
    role: 120,
    notes: 1000
};

const applicationSchema = new mongoose.Schema(
    {
        company: {
            type: String,
            required: true,
            trim: true,
            maxlength: APPLICATION_FIELD_LIMITS.company
        },
        role: {
            type: String,
            required: true,
            trim: true,
            maxlength: APPLICATION_FIELD_LIMITS.role
        },
        status: {
            type: String,
            enum: APPLICATION_STATUSES,
            default: "Applied"
        },
        appliedDate: {
            type: Date,
            default: Date.now
        },
        notes: {
            type: String,
            trim: true,
            maxlength: APPLICATION_FIELD_LIMITS.notes,
            default: ""
        }
    },
    { timestamps: true }
);

const Application = mongoose.model("Application", applicationSchema);

export default Application;
