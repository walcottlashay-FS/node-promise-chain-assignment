// Task: Refactor the following code to use a promise chain instead of nested callbacks.
// The function should fetch a user, then their posts, and finally their comments.

// Promise-based version of fetchUserData
function fetchUserData(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!userId) {
        reject(new Error('User ID is required'));
        return;
      }

      const user = { id: userId, name: 'User ' + userId };
      resolve(user);
    }, 1000);
  });
}

// Promise-based version of fetchUserPosts
function fetchUserPosts(userId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!userId) {
        reject(new Error('User ID is required to fetch posts'));
        return;
      }

      const posts = ['Post 1', 'Post 2', 'Post 3'];
      resolve(posts);
    }, 1000);
  });
}

// Promise-based version of fetchPostComments
function fetchPostComments(postId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!postId) {
        reject(new Error('Post ID is required to fetch comments'));
        return;
      }

      const comments = ['Comment 1', 'Comment 2'];
      resolve(comments);
    }, 1000);
  });
}

// Example usage refactored using Promises and .then() chain
fetchUserData(1)
  .then((user) => {
    console.log('User:', user);

    return fetchUserPosts(user.id);
  })
  .then((posts) => {
    console.log('Posts:', posts);

    return fetchPostComments(posts[0]);
  })
  .then((comments) => {
    console.log('Comments:', comments);
  })
  .catch((error) => {
    console.error('Error:', error.message);
  });