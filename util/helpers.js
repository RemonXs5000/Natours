export default function parseQuery(query) {
  const parsed = {};

  for (const key in query) {
    if (key.includes('[') && key.includes(']')) {
      // e.g. duration[gte] → field=duration, operator=gte
      const [field, operator] = key.split(/\[|\]/).filter(Boolean);

      if (!parsed[field]) parsed[field] = {};
      parsed[field][operator] = query[key];
    } else {
      parsed[key] = query[key];
    }
  }

  return parsed;
}
