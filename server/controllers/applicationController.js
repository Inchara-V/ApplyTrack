import Application from "../models/Application.js";
import {
    getApiError,
    isValidApplicationId,
    validateApplicationInput
} from "../utils/applicationValidation.js";

const sendError = (res, error, fallbackMessage) => {
    const apiError = getApiError(error, fallbackMessage);
    return res.status(apiError.status).json({ message: apiError.message });
};

export const getApplications = async (req, res) => {
    try {
        const applications = await Application.find().sort({ createdAt: -1 });
        return res.status(200).json(applications);
    } catch (error) {
        return sendError(res, error, "Unable to retrieve applications.");
    }
};

export const createApplication = async (req, res) => {
    let applicationData;
    try {
        applicationData = validateApplicationInput(req.body);
    } catch (error) {
        return sendError(res, error, "Unable to create application.");
    }

    try {
        const application = await Application.create(applicationData);
        return res.status(201).json(application);
    } catch (error) {
        return sendError(res, error, "Unable to create application.");
    }
};

export const updateApplication = async (req, res) => {
    if (!isValidApplicationId(req.params.id)) {
        return res.status(400).json({ message: "Invalid application ID." });
    }

    let applicationData;
    try {
        applicationData = validateApplicationInput(req.body, { partial: true });
    } catch (error) {
        return sendError(res, error, "Unable to update application.");
    }

    try {
        const application = await Application.findByIdAndUpdate(
            req.params.id,
            { $set: applicationData },
            { new: true, runValidators: true }
        );

        if (!application) {
            return res.status(404).json({ message: "Application not found." });
        }

        return res.status(200).json(application);
    } catch (error) {
        return sendError(res, error, "Unable to update application.");
    }
};

export const deleteApplication = async (req, res) => {
    if (!isValidApplicationId(req.params.id)) {
        return res.status(400).json({ message: "Invalid application ID." });
    }

    try {
        const application = await Application.findByIdAndDelete(req.params.id);

        if (!application) {
            return res.status(404).json({ message: "Application not found." });
        }

        return res.status(200).json({
            message: "Application deleted successfully"
        });
    } catch (error) {
        return sendError(res, error, "Unable to delete application.");
    }
};
