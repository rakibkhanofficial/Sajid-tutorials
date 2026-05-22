// // Fetch API with types
// interface User {
//     id: number;
//     name: string;
//     email: string;
// }

// async function getUsers(): Promise<User[]> {
//     let response = await fetch('https://api.example.com/users');
//     let data: User[] = await response.json();
//     return data;
// }

// async function createUser(user: Omit<User, 'id'>): Promise<User> {
//     let response = await fetch('https://api.example.com/users', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(user)
//     });
//     return response.json();
// }

// // Promise.all with types
// let promise1: Promise<number> = Promise.resolve(1);
// let promise2: Promise<string> = Promise.resolve("hello");
// let promise3: Promise<boolean> = Promise.resolve(true);

// Promise.all([promise1, promise2, promise3])
//     .then(([num, str, bool]: [number, string, boolean]) => {
//         console.log(num, str, bool);
//     });

// // setTimeout with types
// setTimeout((): void => {
//     console.log("2 seconds later");
// }, 2000);

type userData = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

async function fetchData() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1",
    );
    const data: userData = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

fetchData();
