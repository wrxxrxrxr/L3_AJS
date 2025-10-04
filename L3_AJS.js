const BASE_URL = 'https://jsonplaceholder.typicode.com';

// Универсал запр
const fetchData = endpoint =>
  fetch(`${BASE_URL}/${endpoint}`).then(res => res.json());


///1. CALLBACKS 

function getPostsCallback(cb) {
  fetchData('posts')
    .then(data => data.sort((a, b) => b.title.length - a.title.length))
    .then(cb)
    .catch(console.error);
}

function getCommentsCallback(cb) {
  fetchData('comments')
    .then(data => data.sort((a, b) => a.name.localeCompare(b.name)))
    .then(cb)
    .catch(console.error);
}


///2. PROMISES 

function getUsersPromise() {
  return fetchData('users')
    .then(data =>
      data.map(({ id, name, username, email, phone }) => ({
        id,
        name,
        username,
        email,
        phone,
      }))
    )
    .catch(console.error);
}

function getTodosPromise() {
  return fetchData('todos')
    .then(data => data.filter(todo => !todo.completed))
    .catch(console.error);
}


///3. ASYNC / AWAIT 

const getPostsAsync = async () =>
  fetchData('posts')
    .then(data => data.sort((a, b) => b.title.length - a.title.length))
    .catch(console.error);

const getCommentsAsync = async () =>
  fetchData('comments')
    .then(data => data.sort((a, b) => a.name.localeCompare(b.name)))
    .catch(console.error);

const getUsersAsync = async () =>
  fetchData('users')
    .then(data =>
      data.map(({ id, name, username, email, phone }) => ({
        id,
        name,
        username,
        email,
        phone,
      }))
    )
    .catch(console.error);

const getTodosAsync = async () =>
  fetchData('todos')
    .then(data => data.filter(todo => !todo.completed))
    .catch(console.error);


////Примеры вызова 

getPostsCallback(data => console.log('CALLBACK /posts:', data));
getCommentsCallback(data => console.log('CALLBACK /comments:', data));

getUsersPromise().then(data => console.log('PROMISE /users:', data));
getTodosPromise().then(data => console.log('PROMISE /todos:', data));

(async () => {
  console.log('ASYNC /posts:', await getPostsAsync());
  console.log('ASYNC /comments:', await getCommentsAsync());
  console.log('ASYNC /users:', await getUsersAsync());
  console.log('ASYNC /todos:', await getTodosAsync());
})();
