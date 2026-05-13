const threateService = require("../../services/theatre.service");
const { createSuccessResponse, createErrorResponse } = require("../utils/responseBody");
const { STATUS } = require("../utils/constants");

const create = async (req, res) => {
  try {
    const response = await threateService.createTheatre(req.body);
    if (response && response.err) {
      const errorResponseBody = createErrorResponse();
      errorResponseBody.err = response.err;
      errorResponseBody.message = "Validation failed on few parameters of the request body";
      return res.status(response.code || 422).json(errorResponseBody);
    }
    const successResponseBody = createSuccessResponse("Successfully created the theatre");
    successResponseBody.data = response;
    return res.status(STATUS.CREATED).json(successResponseBody);
  } catch (error) {
    const errorResponseBody = createErrorResponse();
    errorResponseBody.err = error;
    return res.status(STATUS.INTERNAL_SERVER_ERROR).json(errorResponseBody);
  }
};

// Stubs for other handlers (not implemented yet) to avoid runtime errors
const destroy = async (req, res) => {
  const errorResponseBody = createErrorResponse();
  errorResponseBody.message = "Not implemented yet";
  return res.status(STATUS.NOT_FOUND).json(errorResponseBody);
};

const getTheatre = async (req, res) => {
  const errorResponseBody = createErrorResponse();
  errorResponseBody.message = "Not implemented yet";
  return res.status(STATUS.NOT_FOUND).json(errorResponseBody);
};

const getTheatres = async (req, res) => {
  const errorResponseBody = createErrorResponse();
  errorResponseBody.message = "Not implemented yet";
  return res.status(STATUS.NOT_FOUND).json(errorResponseBody);
};

const update = async (req, res) => {
  const errorResponseBody = createErrorResponse();
  errorResponseBody.message = "Not implemented yet";
  return res.status(STATUS.NOT_FOUND).json(errorResponseBody);
};

const updateMovies = async (req, res) => {
  const errorResponseBody = createErrorResponse();
  errorResponseBody.message = "Not implemented yet";
  return res.status(STATUS.NOT_FOUND).json(errorResponseBody);
};

const getMovies = async (req, res) => {
  const errorResponseBody = createErrorResponse();
  errorResponseBody.message = "Not implemented yet";
  return res.status(STATUS.NOT_FOUND).json(errorResponseBody);
};

const checkMovie = async (req, res) => {
  const errorResponseBody = createErrorResponse();
  errorResponseBody.message = "Not implemented yet";
  return res.status(STATUS.NOT_FOUND).json(errorResponseBody);
};

module.exports = {
  create,
  destroy,
  getTheatre,
  getTheatres,
  update,
  updateMovies,
  getMovies,
  checkMovie,
};
