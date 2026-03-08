/**
 * Contract service — mock only. Replace with API calls later.
 */

import { mockContracts } from '../mock';

export async function getContracts() {
  return Promise.resolve([...mockContracts]);
}

export async function getContractById(id) {
  const c = mockContracts.find((x) => x.id === Number(id));
  return Promise.resolve(c ? { ...c } : null);
}

export async function saveContract(payload) {
  // Mock: add or update in-memory; later POST/PUT to API
  return Promise.resolve({ id: payload.id || Date.now(), ...payload });
}

export async function archiveContract(id, archive = true) {
  return Promise.resolve({ id, archived: archive });
}
