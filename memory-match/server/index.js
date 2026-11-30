import express from 'express';
import cors from 'cors';
import { graphql } from 'graphql';
import { schema } from './schema.js';
import { root } from './resolvers.js';

const app = express();
app.use(cors());          // allow the React dev server (port 5173) to call this API
app.use(express.json());  // parse JSON request bodies

// Single GraphQL endpoint. The React app POSTs { query, variables } here.
app.post('/graphql', async (req, res) => {
  const { query, variables } = req.body;
  const result = await graphql({
    schema,
    source: query,
    rootValue: root,
    variableValues: variables,
  });
  res.json(result);
});

app.get('/', (_req, res) => res.send('Memory Match GraphQL API is running. POST queries to /graphql'));

const PORT = 4000;
app.listen(PORT, () => console.log(`Memory Match API ready at http://localhost:${PORT}/graphql`));
