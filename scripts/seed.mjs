import { readFileSync } from 'node:fs';

const base = (process.argv[2] ?? process.env.VITE_API_URL ?? '').replace(/\/+$/, '');

if (!base) {
  console.error('Вкажіть адресу API: npm run seed -- https://ВАШ_ID.mockapi.io/api/v1');
  process.exit(1);
}

const pets = JSON.parse(readFileSync(new URL('../seed/pets.json', import.meta.url), 'utf8'));
const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let created = 0;

for (const pet of pets) {
  const response = await fetch(`${base}/pets`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(pet),
  });

  // if (!response.ok) {
  //   console.error(`Помилка ${response.status} на «${pet.name}». Перевірте адресу API та поля ресурсу pets.`);
  //   process.exit(1);
  // }
  if (!response.ok) {
  const text = await response.text();
  console.error(`Помилка ${response.status} на «${pet.name}»: ${text}`);
  process.exit(1);
}

  created += 1;
  console.log(`[${created}/${pets.length}] ${pet.name}`);
  await pause(300);
}

console.log(`Готово: додано ${created} тварин.`);
