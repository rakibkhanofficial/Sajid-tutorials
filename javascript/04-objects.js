
const sajidAddress = {
    street: "123 Main St",
    city: "Anytown",
    country: "USA"
};

const SajidsData = {
    name: "Sajid",
    age: 25,
    isStudent: true,
    hobbies: ["coding", "gaming", "traveling"],
    address: sajidAddress
};

// Accessing properties
console.log(SajidsData.name); // Output: Sajid
console.log(SajidsData.age); // Output: 25
console.log(SajidsData.hobbies[0]); // Output: coding
console.log(SajidsData.address.city); // Output: Anytown

