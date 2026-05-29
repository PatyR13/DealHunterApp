async function request(url, options) {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }
  return response.json();
}

export const getDeals = () => request("/api/deals");

export const getDeal = (id) => request(`/api/deals/${id}`);

export const createDeal = (deal) =>
  request("/api/deals", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(deal),
  });

export const voteDeal = (id, vote) =>
  request(`/api/deals/${id}/vote`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ vote }),
  });

export const getCatFact = () => request("https://catfact.ninja/fact");
