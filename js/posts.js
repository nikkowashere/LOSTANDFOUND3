// This file contains functions for managing posts. It includes methods for adding, editing, and displaying lost and found items.

const posts = [];

// Function to add a new post
function addPost(title, description, category) {
    const post = {
        id: Date.now(),
        title,
        description,
        category,
        createdAt: new Date(),
    };
    posts.push(post);
    displayPosts();
}

// Function to edit an existing post
function editPost(id, updatedTitle, updatedDescription, updatedCategory) {
    const postIndex = posts.findIndex(post => post.id === id);
    if (postIndex !== -1) {
        posts[postIndex] = {
            ...posts[postIndex],
            title: updatedTitle,
            description: updatedDescription,
            category: updatedCategory,
        };
        displayPosts();
    }
}

// Function to display all posts
function displayPosts() {
    const postsContainer = document.getElementById('posts-container');
    postsContainer.innerHTML = '';
    posts.forEach(post => {
        const postElement = document.createElement('div');
        postElement.className = 'post';
        postElement.innerHTML = `
            <h3>${post.title}</h3>
            <p>${post.description}</p>
            <span>Category: ${post.category}</span>
            <span>Posted on: ${new Date(post.createdAt).toLocaleString()}</span>
        `;
        postsContainer.appendChild(postElement);
    });
}

// Export functions for external use
export { addPost, editPost, displayPosts };