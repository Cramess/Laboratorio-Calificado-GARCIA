const bcrypt = require('bcryptjs');
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME || 'techstore',
  process.env.DB_USER || 'postgres',
  process.env.DB_PASSWORD || '123456',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'postgres',
    logging: false,
  }
);

async function resetPasswords() {
  const password = 'Admin1234';
  const hash = await bcrypt.hash(password, 10);
  console.log('New hash:', hash);
  console.log('Hash length:', hash.length);

  const emails = [
    'admin@techstore.com',
    'gerente@techstore.com',
    'empleado@techstore.com',
    'auditor@techstore.com',
  ];

  for (const email of emails) {
    await sequelize.query(
      "UPDATE usuarios SET password = :hash WHERE email = :email",
      { replacements: { hash, email } }
    );
    console.log(`Updated: ${email}`);
  }

  // Verify
  const [results] = await sequelize.query(
    "SELECT email, char_length(password) as len FROM usuarios"
  );
  console.log('Verification:', results);

  await sequelize.close();
}

resetPasswords().catch(console.error);
