const express = require('express');
const { buildSchema } = require('graphql');
const { graphqlHTTP } = require('express-graphql');

const app = express();


const schema = buildSchema(`
    type Query {
        hello: String
        student: String
    }
`);

const root = {
    hello: () => {
        return "Hello World!";
    },

    student: () => {
        return "Welcome to ABES Engineering College";
    }
};


app.use('/graphql', graphqlHTTP({
    schema: schema,
    rootValue: root,
    graphiql: true
}));


app.listen(3000, () => {
    console.log("Server running at http://localhost:3000/graphql");
});