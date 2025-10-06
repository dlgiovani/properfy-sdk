import { ProperfyClient } from '../src';

async function main() {
  const client = new ProperfyClient({
    baseUrl: '',
    email: '',
    password: '',
  });

  const authInfo = await client.authenticate();
  console.log('Authenticated:', authInfo.name, authInfo.email);
  console.log('Companies:', authInfo.companies.length);

  const properties = await client.properties.list({ page: 1 });
  console.log(`Found ${properties.total} properties`);

  if (properties.data.length > 0) {
    console.log('First property:', properties.data[0]);
  }

  const contracts = await client.contracts.list({ page: 1 });
  console.log(`Found ${contracts.total} contracts`);

  const users = await client.users.list(1);
  console.log(`Found ${users.total} users`);
}

main().catch(console.error);
