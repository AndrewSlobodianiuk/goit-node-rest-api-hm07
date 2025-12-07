import { Contact } from "../db/models/Contact.js";

export const listContacts = async (
  owner,
  { page = 1, limit = 20, favorite } = {}
) => {
  const pageNumber = Math.max(1, Number(page) || 1);
  const limitNumber = Math.max(1, Number(limit) || 20);
  const offset = (pageNumber - 1) * limitNumber;

  const whereClause = {
    owner,
  };

  if (favorite !== undefined) {
    whereClause.favorite = favorite === "true" || favorite === true;
  }

  const { rows, count } = await Contact.findAndCountAll({
    where: whereClause,
    limit: limitNumber,
    offset,
  });

  return { contacts: rows, total: count };
};

export const getContactById = (contactId, owner) =>
  Contact.findOne({
    where: {
      id: contactId,
      owner,
    },
  });

export const addContact = (payload) => Contact.create(payload);

export const updateContact = async (contactId, payload, owner) => {
  const contact = await getContactById(contactId, owner);
  if (!contact) return null;
  await contact.update(payload);
  return contact;
};

export const updateStatusContact = async (contactId, body, owner) =>
  updateContact(contactId, body, owner);

export const removeContact = async (contactId, owner) => {
  const contact = await getContactById(contactId, owner);
  if (!contact) return null;
  await contact.destroy();
  return contact;
};
