import assert from "node:assert/strict";
import test from "node:test";
import {
    APPLICATION_FIELD_LIMITS,
    APPLICATION_STATUSES,
    default as Application
} from "../models/Application.js";
import {
    ApplicationInputError,
    getApiError,
    isValidApplicationId,
    validateApplicationInput
} from "../utils/applicationValidation.js";
import {
    createCorsOptions,
    getAllowedOrigins,
    isOriginAllowed
} from "../config/corsOptions.js";
import { errorHandler } from "../middleware/errorMiddleware.js";

test("create input requires non-empty company and role strings", () => {
    for (const body of [
        { company: 123, role: "Engineer" },
        { company: "Acme", role: {} },
        { company: "  ", role: "Engineer" },
        { company: "Acme", role: "\t" }
    ]) {
        assert.throws(
            () => validateApplicationInput(body),
            ApplicationInputError
        );
    }

    assert.deepEqual(
        validateApplicationInput({ company: " Acme ", role: " Engineer " }),
        { company: "Acme", role: "Engineer" }
    );
});

test("create and update enforce field length limits", () => {
    assert.throws(
        () =>
            validateApplicationInput({
                company: "c".repeat(APPLICATION_FIELD_LIMITS.company + 1),
                role: "Engineer"
            }),
        /Company must be/
    );
    assert.throws(
        () =>
            validateApplicationInput({
                company: "Acme",
                role: "r".repeat(APPLICATION_FIELD_LIMITS.role + 1)
            }),
        /Role must be/
    );
    assert.throws(
        () =>
            validateApplicationInput({
                company: "Acme",
                role: "Engineer",
                notes: "n".repeat(APPLICATION_FIELD_LIMITS.notes + 1)
            }),
        /Notes must be/
    );
    assert.throws(
        () => validateApplicationInput({}, { partial: true }),
        ApplicationInputError
    );
});

test("create and update allow only the supported fields", () => {
    assert.throws(
        () =>
            validateApplicationInput({
                company: "Acme",
                role: "Engineer",
                isAdmin: true
            }),
        /unsupported fields/
    );

    assert.deepEqual(
        validateApplicationInput(
            { notes: "  Follow up  " },
            { partial: true }
        ),
        { notes: "Follow up" }
    );
});

test("status and applied date are validated", () => {
    assert.equal(APPLICATION_STATUSES.includes("Interview"), true);
    assert.throws(
        () =>
            validateApplicationInput({
                company: "Acme",
                role: "Engineer",
                status: "Hired"
            }),
        /Status must be one of/
    );
    assert.throws(
        () =>
            validateApplicationInput({
                company: "Acme",
                role: "Engineer",
                appliedDate: "not-a-date"
            }),
        /Applied date must be a valid ISO 8601 date/
    );
    assert.throws(
        () =>
            validateApplicationInput({
                company: "Acme",
                role: "Engineer",
                appliedDate: "2026-02-31"
            }),
        /Applied date must be a valid ISO 8601 date/
    );
    assert.ok(
        validateApplicationInput({
            company: "Acme",
            role: "Engineer",
            status: "Applied",
            appliedDate: "2026-12-19"
        }).appliedDate instanceof Date
    );
});

test("ObjectId validation accepts only valid ObjectId strings", () => {
    assert.equal(isValidApplicationId("507f1f77bcf86cd799439011"), true);
    assert.equal(isValidApplicationId("not-an-id"), false);
    assert.equal(isValidApplicationId("abcdefghijkl"), false);
});

test("schema enforces the same length and status constraints", () => {
    assert.equal(
        Application.schema.path("company").options.maxlength,
        APPLICATION_FIELD_LIMITS.company
    );
    assert.equal(
        Application.schema.path("role").options.maxlength,
        APPLICATION_FIELD_LIMITS.role
    );
    assert.equal(
        Application.schema.path("notes").options.maxlength,
        APPLICATION_FIELD_LIMITS.notes
    );
    assert.deepEqual(
        Application.schema.path("status").enumValues,
        APPLICATION_STATUSES
    );
});

test("API error responses do not disclose unexpected database errors", () => {
    assert.deepEqual(
        getApiError(new Error("mongodb connection password leaked"), "Unable to save."),
        { status: 500, message: "Unable to save." }
    );
    assert.deepEqual(
        getApiError(new ApplicationInputError("Company is required."), "fallback"),
        { status: 400, message: "Company is required." }
    );
});

test("error middleware sanitizes malformed request and server errors", () => {
    const responses = [];
    const res = {
        status(status) {
            this.statusCode = status;
            return this;
        },
        json(body) {
            responses.push({ status: this.statusCode, body });
            return this;
        }
    };

    errorHandler({ type: "entity.parse.failed", message: "raw parser detail" }, {}, res, () => {});
    errorHandler({ status: 413, message: "raw body detail" }, {}, res, () => {});
    errorHandler({ message: "database credentials" }, {}, res, () => {});

    assert.deepEqual(responses, [
        { status: 400, body: { message: "Request body must contain valid JSON." } },
        { status: 413, body: { message: "Request body is too large." } },
        { status: 500, body: { message: "An unexpected server error occurred." } }
    ]);
});

test("CORS allows configured origins and localhost only outside production", () => {
    const developmentOrigins = getAllowedOrigins(
        "https://applytrack.example, https://preview.example",
        "development"
    );
    assert.deepEqual(developmentOrigins, [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://applytrack.example",
        "https://preview.example"
    ]);
    assert.equal(
        isOriginAllowed("https://applytrack.example", developmentOrigins),
        true
    );
    assert.equal(isOriginAllowed("https://attacker.example", developmentOrigins), false);
    assert.equal(isOriginAllowed(undefined, developmentOrigins), true);

    const productionOrigins = getAllowedOrigins(
        "https://applytrack.example",
        "production"
    );
    assert.deepEqual(productionOrigins, ["https://applytrack.example"]);
    assert.deepEqual(
        getAllowedOrigins("https://applytrack.example", "test"),
        ["https://applytrack.example"]
    );

    const corsOptions = createCorsOptions(productionOrigins);
    corsOptions.origin("https://applytrack.example", (error, allowed) => {
        assert.equal(error, null);
        assert.equal(allowed, true);
    });
    corsOptions.origin("https://attacker.example", (error, allowed) => {
        assert.equal(error, null);
        assert.equal(allowed, false);
    });
});
