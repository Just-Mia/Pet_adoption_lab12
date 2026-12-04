const base = 'https://6b11ec21346a7b14ea749038.mockapi.io/api/v1';

const full = {
  name: 'Test',
  species: 'dog',
  breed: 'Mix',
  age_months: 12,
  size: 'small',
  gender: 'male',
  description: 'Test',
  image_url: 'https://example.com/a.jpg',
  status: 'available',
  created_at: '2026-12-04T10:00:00.000Z',
};

const body = {};
for (const [key, value] of Object.entries(full)) {
  body[key] = value;
  const res = await fetch(`${base}/pets`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  console.log(`+ ${key}: ${res.status} ${await res.text()}`);
  if (!res.ok) break;
}