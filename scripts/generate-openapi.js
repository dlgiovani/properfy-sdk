const postmanToOpenApi = require('postman-to-openapi');
const fs = require('fs');
const path = require('path');

const postmanCollection = path.join(__dirname, '..', 'schemas', 'Properfy Public REST API.postman_collection.json');
const outputFile = path.join(__dirname, '..', 'schemas', 'openapi.yaml');

postmanToOpenApi(postmanCollection, outputFile, {
  defaultTag: 'General'
})
  .then(() => {
    console.log('OpenAPI spec generated successfully!');
  })
  .catch((err) => {
    console.error('Error converting Postman to OpenAPI:', err);
    process.exit(1);
  });
