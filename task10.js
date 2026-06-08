const { log } = require("console");
const fs = require("fs/promises");

// 1
async function userInfo() {
  const resp = await fetch("https://jsonplaceholder.typicode.com/users");
  const data = await resp.json();
  const newArr = data.reduce((prev, curr) => {
    prev.push({
      id: curr.id,
      name: curr.name,
      username: curr.username,
      email: curr.email,
    });
    return prev;
  }, []);
  console.log(newArr);

  await fs.writeFile("users.json", JSON.stringify(newArr));
}

// userInfo()

// 2
// const [, , operation, name, number] = process.argv;
// async function phoneContacts(operation, name, number) {
//   if (operation === "add") {
//     const readData = (await fs.readFile("contacts.json", "utf-8")) || [];
//     const parseData = readData.length > 0 ? JSON.parse(readData) : [];
//     let isNumber = false;
//     parseData.forEach((contact) => {
//       if (contact.number === number) {
//         isNumber = true;
//       }
//     });
//     if (isNumber) {
//       console.log("number already in the contacts");
//     } else {
//       parseData.push({ name: `${name}`, number: `${number}` });
//       await fs.writeFile("contacts.json", JSON.stringify(parseData));
//     }
//   } else if (operation === "show") {
//     const data = await fs.readFile("contacts.json", "utf-8");
//     console.log(data);
//   } else if (operation === "delete") {
//     const readData = (await fs.readFile("contacts.json", "utf-8")) || [];
//     const parseData = readData.length > 0 ? JSON.parse(readData) : [];
//     let isNumber = false;
//     parseData.forEach((contact) => {
//       if (contact.number === number) {
//         isNumber = true;
//       }
//     });
//     if (isNumber) {
//       parseData = parseData.filter((contact) => contact.number !== number);
//       await fs.writeFile("contacts.json", JSON.stringify(parseData));
//     } else {
//       console.log("no such number");
//     }
//   }
// }

// phoneContacts(operation, name, number);

const [, , operation, number, name] = process.argv;

async function phoneContacts(operation, number, name) {
  if (operation === "add") {
    const readData = (await fs.readFile("contacts.json", "utf-8")) || [];
    const parseData = readData.length > 0 ? JSON.parse(readData) : [];
    let isNumber = false;
    parseData.forEach((contact) => {
      if (contact.number === number) {
        isNumber = true;
      }
    });
    if (isNumber) {
      console.log("number already in the contacts");
    } else {
      parseData.push({ number: `${number}`, name: `${name}` });
      await fs.writeFile("contacts.json", JSON.stringify(parseData));
    }
  } else if (operation === "show") {
    const data = await fs.readFile("contacts.json", "utf-8");
    console.log(data);
  } else if (operation === "delete") {
    const readData = (await fs.readFile("contacts.json", "utf-8")) || [];

    let parseData = readData.length > 0 ? JSON.parse(readData) : [];

    let isNumber = false;
    parseData.forEach((contact) => {
      if (contact.number === number) {
        isNumber = true;
      }
    });
    if (isNumber) {
      parseData = parseData.filter((contact) => contact.number !== number);
      await fs.writeFile("contacts.json", JSON.stringify(parseData, null, 2));
    } else {
      console.log("no such number");
    }
  }
}

// phoneContacts(operation, number, name);


// 3
const [, , arg1, arg2, arg3] = process.argv;

async function manageCars() {
  const readData = await fs.readFile("cars.json", "utf-8");
  const parseData = readData.length > 0 ? JSON.parse(readData) : [];

  if (arg1 === "show") {
    const filterValue = arg2;

    const filteredCars = parseData.filter((car) => {
      return car.carReleaseDate === filterValue || car.carColor === filterValue;
    });

    console.log(filteredCars);
  } 

  else {
    const carName = arg1;
    const carReleaseDate = arg2;
    const carColor = arg3;

    const newCar = {
      carName: carName,
      carReleaseDate: carReleaseDate,
      carColor: carColor
    };

    parseData.push(newCar);

    await fs.writeFile("cars.json", JSON.stringify(parseData));
  }
}

// manageCars();



// 4
async function processTextFile() {
  
  const textContent = await fs.readFile("random.txt", "utf-8");
  const charCount = textContent.length;

  const wordsArray = textContent.match(/\b\w+\b/g) || [];
  const wordCount = wordsArray.length;

  const vowelsArray = textContent.match(/[aeiouAEIOU]/g) || [];
  const vowelCount = vowelsArray.length;

  const resultData = {
    word: wordCount,
    vowel: vowelCount,
    chars: charCount
  };

  await fs.writeFile("result.json", JSON.stringify(resultData), "utf-8");
  console.log(resultData);
}

// processTextFile();