const http = require('http');

const app = require('./app');
const { mongoConnect } = require('./services/mongo');

const {loadPlanetsData} = require('./models/planets.model');

const {loadInitialData} = require('./models/launches.model');


const PORT = process.env.PORT || 8000;

const server = http.createServer(app);


async function startServer(){
  try {
     await mongoConnect();

     await loadPlanetsData();
      await loadInitialData();
     
     server.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error);
  }

}
startServer();