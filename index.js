function createLoginTracker(userInfo) {
    let attemptCount = 0;

    return (passwordAttempt) => {

        if (attemptCount >= 3) {
            return "Account locked due to too many failed login attempts";
        }

        attemptCount++;

        if (passwordAttempt === userInfo.password) {
            return "Login successful";
        } else {
            return `Login failed (Attempt ${attemptCount})`;
        }
    };
}

const user = {
    username: "najuu",
    password: "hello1"
};

const login = createLoginTracker(user);

// Test cases
console.log(login("wrong"));     
console.log(login("1234"));    
console.log(login("hello1"));    
console.log(login("wrong"));   
console.log(login("hello1"));    