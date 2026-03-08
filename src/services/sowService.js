/**
 * SOW service — mock only. Replace with API calls later.
 */

import { mockSows } from '../mock';

export async function getSows() {
  return Promise.resolve([...mockSows]);
}

export async function getSowById(id) {
  const s = mockSows.find((x) => x.id === Number(id));
  return Promise.resolve(s ? { ...s } : null);
}

export async function saveSow(payload) {
  return Promise.resolve({ id: payload.id || Date.now(), ...payload });
}
