import mongoose from "mongoose";
import {
    APPLICATION_FIELD_LIMITS,
    APPLICATION_STATUSES
} from "../models/Application.js";

const ALLOWED_FIELDS = new Set([
    "company",
    "role",
    "status",
    "appliedDate",
    "notes"
]);

export class ApplicationInputError extends Error {
    constructor(message) {
        super(message);
        this.name = "ApplicationInputError";
    }
}

export const isValidApplicationId = (id) =>
    mongoose.isObjectIdOrHexString(id);

export const validateApplicationInput = (body, { partial = false } = {}) => {
    if (!body || typeof body !== "object" || Array.isArray(body)) {
        throw new ApplicationInputError("Request body must be an object.");
    }

    const fields = Object.keys(body);
    if (fields.some((field) => !ALLOWED_FIELDS.has(field))) {
        throw new ApplicationInputError("Request contains unsupported fields.");
    }

    if (fields.length === 0) {
        throw new ApplicationInputError("Provide at least one application field.");
    }

    const data = {};
    for (const field of ["company", "role"]) {
        if (!partial || Object.hasOwn(body, field)) {
            const value = body[field];
            if (typeof value !== "string" || value.trim().length === 0) {
                throw new ApplicationInputError(
                    `${field === "company" ? "Company" : "Role"} must be a non-empty string.`
                );
            }
            if (value.trim().length > APPLICATION_FIELD_LIMITS[field]) {
                throw new ApplicationInputError(
                    `${field === "company" ? "Company" : "Role"} must be ${APPLICATION_FIELD_LIMITS[field]} characters or fewer.`
                );
            }
            data[field] = value.trim();
        }
    }

    if (Object.hasOwn(body, "status")) {
        if (
            typeof body.status !== "string" ||
            !APPLICATION_STATUSES.includes(body.status)
        ) {
            throw new ApplicationInputError(
                `Status must be one of: ${APPLICATION_STATUSES.join(", ")}.`
            );
        }
        data.status = body.status;
    }

    if (Object.hasOwn(body, "appliedDate")) {
        const date =
            typeof body.appliedDate === "string"
                ? body.appliedDate.trim()
                : "";
        const dateParts = /^(\d{4})-(\d{2})-(\d{2})(?:T.*)?$/.exec(date);
        const parsedDate = Date.parse(date);
        const calendarDate = dateParts
            ? new Date(`${dateParts[1]}-${dateParts[2]}-${dateParts[3]}T00:00:00.000Z`)
            : null;
        if (
            !dateParts ||
            Number.isNaN(parsedDate) ||
            calendarDate.getUTCFullYear() !== Number(dateParts[1]) ||
            calendarDate.getUTCMonth() + 1 !== Number(dateParts[2]) ||
            calendarDate.getUTCDate() !== Number(dateParts[3])
        ) {
            throw new ApplicationInputError(
                "Applied date must be a valid ISO 8601 date."
            );
        }
        data.appliedDate = new Date(parsedDate);
    }

    if (Object.hasOwn(body, "notes")) {
        if (typeof body.notes !== "string") {
            throw new ApplicationInputError("Notes must be a string.");
        }
        if (body.notes.trim().length > APPLICATION_FIELD_LIMITS.notes) {
            throw new ApplicationInputError(
                `Notes must be ${APPLICATION_FIELD_LIMITS.notes} characters or fewer.`
            );
        }
        data.notes = body.notes.trim();
    }

    return data;
};

export const getApiError = (error, fallbackMessage) => {
    if (error instanceof ApplicationInputError) {
        return { status: 400, message: error.message };
    }

    if (
        error instanceof mongoose.Error.ValidationError ||
        error instanceof mongoose.Error.CastError
    ) {
        return { status: 400, message: "Invalid application data." };
    }

    return { status: 500, message: fallbackMessage };
};
