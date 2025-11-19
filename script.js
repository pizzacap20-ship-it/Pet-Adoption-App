let pets = [];

function addPet() {
  const name = prompt("Enter pet's name:");
  const type = prompt("Enter pet's type:");
  const age = prompt("Enter pet's age:");

  const newPet = {
    name: name,
    type: type,
    age: age,
  };

  pets.push(newPet);

  alert('Pet added!');
}

function viewPets() {
  let petListString = 'List of pets:\n';

  for (const pet of pets) {
    petListString += `${pet.name} (${pet.type}) - ${pet.age} years old\n`;
  }

  alert(petListString);
}
