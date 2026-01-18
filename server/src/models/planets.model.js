const fs = require('fs');
const path = require('path');
const {parse} = require('csv-parse');


const habitablePlanet = [];

function isHabitablePlanet(planets) {
    return planets['koi_disposition'] === 'CONFIRMED'
    && planets['koi_insol'] > 0.36 && planets['koi_insol'] < 1.11
    && planets['koi_prad'] < 1.6;
}

function loadPlanetsData() {
return new Promise((resolve, reject) => {
    fs.createReadStream(path.join(__dirname, '..', '..', 'data', 'Kepler_data.csv'))
    .pipe(parse({
        comment: '#',
        columns: true,
    }))
    .on('data', (data)=> {
    if (isHabitablePlanet(data)) {
        habitablePlanet.push(data); 
    }
  
})
.on('error', (error) =>{
    console.log(error)
    reject(error);
})
.on('end', () => {
    console.log(`${habitablePlanet.length} planets found`);
    resolve();
  });
});
}

module.exports = {
    loadPlanetsData,
  planets: habitablePlanet,
};