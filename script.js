const users = [
    { name: 'Charlie', age: 35 },
    { name: 'Alice', age: 25 },
    { name: 'Bob', age: 30 }
   
];

function sortUsers() {
    const sortedNames = users
        .slice()
        .sort((a, b) => a.age - b.age)
        .map(user => user.name);

    const userList = document.getElementById('userList');
    userList.innerHTML = ''; 

    sortedNames.forEach(name => {
        const li = document.createElement('li');
        li.textContent = name;
        userList.appendChild(li);
    });
}


sortUsers();
