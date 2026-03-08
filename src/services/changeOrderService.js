/**
 * Change Order service — mock only. Replace with API calls later.
 */

import { mockChangeOrders } from '../mock';

export async function getChangeOrders() {
  return Promise.resolve([...mockChangeOrders]);
}

export async function getChangeOrderById(id) {
  const co = mockChangeOrders.find((x) => x.id === Number(id));
  return Promise.resolve(co ? { ...co } : null);
}

export async function saveChangeOrder(payload) {
  return Promise.resolve({ id: payload.id || Date.now(), ...payload });
}
