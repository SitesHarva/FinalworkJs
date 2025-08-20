const post = JSON.parse(localStorage.getItem('currentPost'));

const mainContainer = document.createElement('div');
document.body.appendChild(mainContainer);

const postContainer = document.createElement('div');
postContainer.id = 'post';
mainContainer.appendChild(postContainer);

const commentsContainer = document.createElement('div');
commentsContainer.id = 'comments';
mainContainer.appendChild(commentsContainer);

if (!post) {
    postContainer.innerText = 'поста нема'
} else {
    for (let key in post) {
    const postInfo = document.createElement('p');
    postInfo.innerHTML = `${key} : ${post[key]}`

    postContainer.appendChild(postInfo);
}


fetch(`https://jsonplaceholder.typicode.com/posts/${post.id}/comments`)
    .then((response) => {return response.json()})
    .then((comments) => {

        const commentsContainer = document.getElementById('comments');

        for (let comment of comments) {
            const commentBlock = document.createElement('div');
            commentBlock.classList.add('comment');
            commentBlock.innerHTML = `
                <p>Id: ${comment.id}</p>
                <p>Name: ${comment.name}</p>
                <p>Email: ${comment.email}</p>
                <p>Body: ${comment.body}</p>
            `;

            commentsContainer.appendChild(commentBlock);
        }
    
});
}