import { HttpError } from "../helpers/HttpError.js";
import * as ContactsService from "../services/contactsServices.js";

export const getAllContacts = async (req, res) => {
  const { page = 1, limit = 20, favorite } = req.query;

  const { contacts, total } = await ContactsService.listContacts(req.user.id, {
    page,
    limit,
    favorite,
  });

  const currentPage = Number(page) || 1;
  const perPage = Number(limit) || 20;

  const pagination = {
    page: currentPage,
    limit: perPage,
    totalPages: perPage > 0 ? Math.ceil(total / perPage) : 0,
    totalItems: total,
    hasNextPage: currentPage * perPage < total,
    hasPrevPage: currentPage > 1,
    nextPage: currentPage * perPage < total ? currentPage + 1 : null,
    prevPage: currentPage > 1 ? currentPage - 1 : null,
    currentCount: contacts.length,
  };

  res.status(200).json({ contacts, ...pagination });
};

export const getOneContact = async (req, res, next) => {
  const contact = await ContactsService.getContactById(
    req.params.id,
    req.user.id
  );

  if (!contact) {
    throw HttpError(404, "Not found");
  }

  res.status(200).json(contact);
};

export const createContact = async (req, res) => {
  const contact = await ContactsService.addContact({
    ...req.body,
    owner: req.user.id,
  });

  res.status(201).json(contact);
};

export const updateContact = async (req, res, next) => {
  if (!Object.keys(req.body).length) {
    throw HttpError(400, "Body must have at least one field");
  }

  const newContact = await ContactsService.updateContact(
    req.params.id,
    req.body,
    req.user.id
  );

  if (!newContact) {
    throw HttpError(404, "Not found");
  }

  res.status(200).json(newContact);
};

export const updateStatusContact = async (req, res) => {
  const newContact = await ContactsService.updateStatusContact(
    req.params.id,
    req.body,
    req.user.id
  );

  if (!newContact) {
    throw HttpError(404, "Not found");
  }

  res.status(200).json(newContact);
};

export const deleteContact = async (req, res, next) => {
  const contact = await ContactsService.removeContact(
    req.params.id,
    req.user.id
  );

  if (!contact) {
    throw HttpError(404, "Not found");
  }

  res.status(200).json(contact);
};
