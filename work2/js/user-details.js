fetch('https://jsonplaceholder.typicode.com/users')
.then((response) => {return response.json()})
.then((users) => {

    const usersContainer = document.createElement('div');
    usersContainer.id = 'user-details-container';

    document.body.appendChild(usersContainer);

    for (let user of users) {

        const userContainer = document.createElement('div');
        userContainer.classList.add('user-info-block');
        usersContainer.appendChild(userContainer);

        userContainer.innerHTML = `
            <p>Id: ${user.id}</p>
            <p>Name: ${user.name}</p>
            <p>Username: ${user.username}</p>
            <p>Email: ${user.email}</p>
            <p>Phone: ${user.phone}</p>
            <p>Website: ${user.website}</p>
        `
        const companyBlock = document.createElement('div');

        companyBlock.innerHTML = `
            <h3>Company</h3>
            <p>Name: ${user.company.name}</p>
            <p>Bs: ${user.company.bs}</p>
            <p>CatchPhrase: ${user.company.catchPhrase}</p>
        `

        const addressBlock = document.createElement('div');

        addressBlock.innerHTML = `
            <h3>Address</h3>
            <p>City: ${user.address.city}</p>
            <p>Street: ${user.address.street}</p>
            <p>Suite: ${user.address.suite}</p>
            <p>Cipcode: ${user.address.zipcode}</p>
            <p>Geo lat: ${user.address.geo.lat}</p>
            <p>Geo lng: ${user.address.geo.lng}</p>
        `

        const userPostBtn = document.createElement('button')
        userPostBtn.classList.add('user-post-btn');
        userPostBtn.innerText = 'post of current user';

        const postContainer = document.createElement('div');
        postContainer.classList.add('posts-grid')

        userPostBtn.onclick = function() {

            if (postContainer.innerHTML === '') {

            fetch(`https://jsonplaceholder.typicode.com/users/${user.id}/posts`)
            .then((response) => {return response.json()})
            .then((posts) => {

                for (let post of posts) {
                    const postItem = document.createElement('div');
                    postItem.classList.add('post-item');
                    const postTitle = document.createElement('p');
                    postTitle.innerText = post.title

                    const detailsLink = document.createElement('button');
                    detailsLink.innerText = 'details';
                    detailsLink.onclick = function() {
                        localStorage.setItem('currentPost', JSON.stringify(post))
                        window.location.href = 'post-details.html';
                    }

                    postItem.append(postTitle, detailsLink);
                    postContainer.appendChild(postItem);
                }
            })
        } else {
            postContainer.innerHTML = '';
        }
        }
        userContainer.append(companyBlock, addressBlock, userPostBtn, postContainer);
    }
});