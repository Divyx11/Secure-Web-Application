// //setTimeout

// console.log("hello1");
// function timing() {
//   console.log("hello2");
// }
// setTimeout(timing, 2000);
// console.log("hello3");

// console.log("hello1");
// setTimeout(() => {
//   console.log("hello2");
// }, 3000);
// console.log("hello3");

//promises

// Goal: Create a function greetUser(name, callback) that waits 2 seconds using setTimeout, prints "Hello, <name>!", and then executes the callback.
// Test: Pass a callback that logs "Welcome to the dashboard."

// const greetUser = (name, callback) => {
//   setTimeout(() => {
//     console.log(`Hello ${name}!`);
//     callback();
//   }, 2000);
// };

// const greet = () => {
//   console.log("Welcome to the dashboard");
// };

// greetUser("Divy", greet);

// 2. Error-First Callback Simulation
// • Goal: Write a function divide(a, b, callback) that simulates an async calculation (1-second delay). If b === 0, pass an Error("Cannot divide by zero") as the first argument to the callback. Otherwise, pass null as the first argument and the result as the second.
// • Test: Call it with (10, 2) and (10, 0) and log the error or result properly.

// const divide = (a, b, callback) => {
//   setTimeout(() => {
//     if (b === 0) {
//       return callback(new Error("Cannot divide by zero."));
//     }
//     callback(null, a / b);
//   }, 1000);
// };

// const handleResult = (a, b) => {
//   if (a) {
//     console.log(a.message);
//     return;
//   }
//   console.log(b);
// };

// divide(10, 2, handleResult);
// divide(10, 0, handleResult);

// 3. Callback Hell Refactoring Prep
// • Goal: Chain three simulated async steps using nested callbacks (1 second each):
// 	1. loginUser(username, cb) → returns { userId: 1 }
// 	2. getUserProfile(userId, cb) → returns { username, role: "Admin" }
// 	3. getPermissions(role, cb) → returns ["read", "write"]
// • Test: Log the final permissions array after all three steps finish.

// const loginUser = (username, cb) => {
//   setTimeout(() => {
//     cb({ userId: 1 });
//   }, 1000);
// };
// const getUserProfile = (userId, cb) => {
//   setTimeout(() => {
//     cb({ userId, role: "Admin" });
//   }, 1000);
// };
// const getPermissions = (role, cb) => {
//   setTimeout(() => {
//     cb(["read", "write"]);
//   }, 1000);
// };

// loginUser("Divy", (user) => {
//   getUserProfile(user.userId, (profile) => {
//     getPermissions(profile.role, (permissions) => {
//       console.log("Final Permissions:", permissions);
//     });
//   });
// });

// Level 2: Promises (Chaining & Error Handling)

// Focus on creating Promises, chaining .then(), and handling failures with .catch().
// 4. Promisify a Function
// • Goal: Convert your divide(a, b, callback) function from Exercise 2 into dividePromise(a, b) that returns a Promise. Reject if b === 0, and resolve with the quotient otherwise.
// • Test: Chain .then() to double the result and .catch() to handle division by zero.


const dividePromise = (a, b) => {
  return new Promise((res, rej) => {
    setTimeout(() => {
      if (b === 0) {
        rej(new Error("Cannot divide by zero."));
      } else {
        res("Result of a / b : " + a / b);
      }
    }, 1000);
  });
};

dividePromise(10, 2)
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err.message);
  });
dividePromise(10, 0)
  .then((res) => {
    console.log(res);
  })
  .catch((err) => {
    console.log(err.message);
  });

// 5. Flatten the Callback Hell
// • Goal: Rewrite Exercise 3 (loginUser, getUserProfile, getPermissions) so each function returns a Promise.
// • Test: Execute them sequentially using a flat .then().then().then() chain instead of nesting.

// const loginUser = (username, cb) => {
//   setTimeout(() => {
//     cb({ userId: 1 });
//   }, 1000);
// };
// const getUserProfile = (userId, cb) => {
//   setTimeout(() => {
//     cb({ userId, role: "Admin" });
//   }, 1000);
// };
// const getPermissions = (role, cb) => {
//   setTimeout(() => {
//     cb(["read", "write"]);
//   }, 1000);
// };

// loginUser("Divy", (user) => {
//   getUserProfile(user.userId, (profile) => {
//     getPermissions(profile.role, (permissions) => {
//       console.log("Final Permissions:", permissions);
//     });
//   });
// });

const loginUser = (username) => {
  return new Promise((res) => {
    setTimeout(() => {
      res({ userId: 1 });
    }, 1000);
  });
};
const getUserProfile = (userId) => {
  return new Promise((res) => {
    setTimeout(() => {
      res({ userId, role: "Admin" });
    }, 1000);
  });
};
const getPermissions = (role) => {
  return new Promise((res) => {
    setTimeout(() => {
      res(["read", "write"]);
    }, 1000);
  });
};

loginUser("Divy")
  .then((user) => {
    console.log(user);
    return getUserProfile(user.userId);
  })
  .then((profile) => {
    console.log(profile);
    return getPermissions(profile.role);
  })
  .then((permissions) => {
    console.log(permissions);
  })
  .catch((err) => {
    console.log(err.message);
  });


  // 6. Parallel Execution with Promise.all
// • Goal: Simulate fetching data from three independent APIs (fetchPosts(), fetchComments(), fetchLikes()), each resolving after a random delay between 1–3 seconds.
// • Test: Use Promise.all to wait until all three finish, then log a combined summary object. Bonus: Make one reject and see how Promise.allSettled behaves differently.
console.log("=====================================================================================");


const getRandomDelay = () => Math.floor(Math.random() * 2000) + 1000;

const fetchPosts = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(["Post 1", "Post 2"]);
    }, getRandomDelay());
  });
};

const fetchComments = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(["Nice post!", "Thanks for sharing"]);
    }, getRandomDelay());
  });
};

const fetchLikes = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(42);
    }, getRandomDelay());
  });
};


console.time("Promise.all Time");

Promise.all([fetchPosts(), fetchComments(), fetchLikes()])
  .then(([posts, comments, likes]) => {
    const summary = {
      posts,
      comments,
      likes,
    };
    console.log("Combined Summary:", summary);
    console.timeEnd("Promise.all Time");
  })
  .catch((err) => {
    console.error("Promise.all failed:", err.message);
  });

const fetchBrokenApi = () => {
  return new Promise((_, reject) => {
    setTimeout(() => {
      reject(new Error("Comments service is down"));
    }, 1500);
  });
};

Promise.allSettled([fetchPosts(), fetchBrokenApi(), fetchLikes()]).then(
  (results) => {
    console.log("\nPromise.allSettled Results:");
    console.log(results);
  }
);
