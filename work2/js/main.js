fetch('https://jsonplaceholder.typicode.com/users')
.then((response) => {return response.json()})
.then((users) => {

    const usersContainer = document.createElement('div');
    usersContainer.id = 'usersContainer';
    document.body.appendChild(usersContainer);

    for (let user of users) {

        const userContainer = document.createElement('div');
        userContainer.classList.add('user');
        document.body.appendChild(userContainer);

        const userInfo = document.createElement('p');
        userInfo.classList.add('user-info');
        userInfo.innerText = `Id: ${user.id} Name: ${user.name}`;

        const detailBtn = document.createElement('button');
        detailBtn.classList.add('user-btn');
        detailBtn.innerText = 'details';

        detailBtn.onclick = function() {
            window.location.href = 'user-details.html';
        }
        userContainer.append(userInfo, detailBtn);
        usersContainer.appendChild(userContainer);
    }
});