const express = require("express")
const app = express();

app.use(express.json());


///

const petShop = [
    {id:1, name: "labradoras"},
    {id:2, name: "auksinis retrieveris"},
    {id:3, name: "cihuina"},
    {id:4, name: "haskis"},
    {id:5, name: "pitbul"},
    {id:6, name: "vokeciu aviganis"},
    {id:7, name: "vokeciu dogas"},
]

//get read data from database

app.get("/pets/all", (request, response) => {
    response.send(petShop)
})

///get read one record from database
app.get("/pets/all/:id", (request, response) => {
    const customPet = petShop.find(
      (pet) => pet.id === parseInt(request.params.id)
    );

    if(!customPet){
        response.status(404).send("animal not found in existance")
    }
    response.send(customPet);
})
///post create record to database

app.post("/pets/all", (request, response) => {
    const newPet = {
      id: petShop.length + 1,
      name: request.body.petName,
    };
   
    petShop.push(newPet);
   
    response.send(newPet);
  });

  //put update record in database
  app.put("/pets/all/:id", (request, response) => {
    const renewPet = petShop.find(
      (pet) => pet.id === parseInt(request.params.id)
    );
   
    if (!renewPet) {
      response.status(404).send("not found");
    }
   
    request.name = request.body.petName;
   
    response.send(renewPet);
  });
///delete, self explanitory 

app.delete("/pets/all/:id", (request, response) => {
    const deletePet = petShop.find(
      (pet) => pet.id === parseInt(request.params.id)
    );
   
    if (!deletePet) {
      response.status(404).send("not found");
    }
   
    const petIndex = petShop.indexOf(deletePet);
    petShop.splice(petIndex, 1);
   
    response.send(deletePet);
  });

app.listen(5000, () => {
    console.log("serveris veikia ant 5000 prto");
});